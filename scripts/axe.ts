// Runs axe over every story of the built Storybook (`storybook-static/`), in a light and a dark theme, at a desktop
// viewport, and exits non-zero on any serious or critical violation. Minor and moderate findings are listed and do not
// fail the run. What axe could not decide (its `incomplete` results, most often a colour over a background it cannot
// compute) is counted per rule and never fails the run: a person checks those. `make axe` builds Storybook first;
// `bun scripts/axe.ts` runs over the build that is there. AXE_VERBOSE=1 lists every undecided node.
//
// The appearances default to the default theme in light and in dark. AXE_THEMES=all runs every shipped theme in both
// modes; AXE_THEMES=paper:dark,ink:light names some. AXE_STORIES=<substring> keeps only the stories whose id has it.
import { readFile } from 'node:fs/promises';
import { createServer, type Server } from 'node:http';
import { extname, join, normalize } from 'node:path';
import axe from 'axe-core';
import { chromium, type Browser } from 'playwright-core';
import { THEMES } from '../src/lib/appearance/core.js';

const ROOT = join(import.meta.dirname, '..', 'storybook-static');
const FAILING = new Set(['serious', 'critical']);
// A story is a component on a bare page: the rules that judge a whole document's landmarks and headings judge the
// harness, not the component.
const PAGE_RULES = ['region', 'landmark-one-main', 'page-has-heading-one'];
const CONCURRENCY = Number(process.env['AXE_CONCURRENCY'] ?? 4);

type Appearance = { theme: string; mode: 'light' | 'dark' };
type Finding = {
	/** A violation, or a check axe could not decide. */
	kind: 'violation' | 'incomplete';
	story: string;
	appearance: string;
	rule: string;
	impact: string;
	targets: string[];
	help: string;
};

function appearances(): Appearance[] {
	const spec = process.env['AXE_THEMES'];
	if (spec === 'all') {
		return THEMES.flatMap((t) => [
			{ theme: t.id, mode: 'light' as const },
			{ theme: t.id, mode: 'dark' as const },
		]);
	}
	if (spec) {
		return spec.split(',').map((pair) => {
			const [theme = 'ink', mode = 'light'] = pair.split(':');
			if (mode !== 'light' && mode !== 'dark')
				throw new TypeError(`mode must be light or dark: ${pair}`);
			return { theme, mode };
		});
	}
	return [
		{ theme: 'ink', mode: 'light' },
		{ theme: 'ink', mode: 'dark' },
	];
}

const TYPES: Record<string, string> = {
	'.html': 'text/html',
	'.js': 'text/javascript',
	'.mjs': 'text/javascript',
	'.css': 'text/css',
	'.json': 'application/json',
	'.svg': 'image/svg+xml',
	'.woff': 'font/woff',
	'.woff2': 'font/woff2',
	'.png': 'image/png',
};

function serve(): Promise<Server> {
	const server = createServer(async (request, response) => {
		const path = normalize(decodeURIComponent(new URL(request.url ?? '/', 'http://x').pathname));
		try {
			const body = await readFile(join(ROOT, path === '/' ? 'index.html' : path));
			response.writeHead(200, {
				'content-type': TYPES[extname(path)] ?? 'application/octet-stream',
			});
			response.end(body);
		} catch {
			response.writeHead(404).end();
		}
	});
	return new Promise((done) => server.listen(0, '127.0.0.1', () => done(server)));
}

async function storyIds(): Promise<string[]> {
	const index = JSON.parse(await readFile(join(ROOT, 'index.json'), 'utf8')) as {
		entries: Record<string, { id: string; type: string }>;
	};
	const filter = process.env['AXE_STORIES'];
	return Object.values(index.entries)
		.filter((e) => e.type === 'story' && (!filter || e.id.includes(filter)))
		.map((e) => e.id)
		.sort();
}

async function audit(
	browser: Browser,
	base: string,
	id: string,
	look: Appearance,
): Promise<Finding[]> {
	const context = await browser.newContext({
		viewport: { width: 1440, height: 900 },
		reducedMotion: 'reduce',
	});
	const page = await context.newPage();
	try {
		const globals = `theme:${look.theme};mode:${look.mode}`;
		await page.goto(`${base}/iframe.html?id=${id}&viewMode=story&globals=${globals}`);
		await page.waitForFunction(
			() =>
				document.body.classList.contains('sb-show-main') ||
				document.body.classList.contains('sb-show-errordisplay'),
		);
		if (await page.evaluate(() => document.body.classList.contains('sb-show-errordisplay'))) {
			const message = await page.locator('#error-message').textContent();
			return [
				{
					kind: 'violation',
					story: id,
					appearance: `${look.theme}:${look.mode}`,
					rule: 'story-error',
					impact: 'critical',
					targets: [],
					help: message ?? 'the story threw',
				},
			];
		}
		// Fonts and a frame for any portal a story opens on mount.
		await page.evaluate(() =>
			document.fonts.ready.then(() => new Promise((r) => requestAnimationFrame(r))),
		);
		await page.waitForTimeout(150);
		await page.addScriptTag({ content: axe.source });
		// Storybook's a11y addon runs its own axe on the story as it renders, on the same `window.axe`; a run that
		// starts while the addon's is still going is refused ("Axe is already running"), so it waits and asks again.
		const run = () =>
			page.evaluate(
				(disabled) =>
					(window as unknown as { axe: typeof axe }).axe.run(
						{ include: [['body']], exclude: [['#storybook-docs'], ['.sb-wrapper']] },
						{ rules: Object.fromEntries(disabled.map((r) => [r, { enabled: false }])) },
					),
				PAGE_RULES,
			);
		let result: axe.AxeResults | undefined;
		for (let attempt = 1; result === undefined; attempt += 1) {
			try {
				result = await run();
			} catch (error) {
				if (attempt >= 10 || !String(error).includes('Axe is already running')) throw error;
				await page.waitForTimeout(200);
			}
		}
		const found = (kind: Finding['kind']) => (v: axe.Result) => ({
			kind,
			story: id,
			appearance: `${look.theme}:${look.mode}`,
			rule: v.id,
			impact: v.impact ?? 'unknown',
			targets: v.nodes.map((n) => n.target.join(' ')),
			help: v.help,
		});
		return [
			...result.violations.map(found('violation')),
			...result.incomplete.map(found('incomplete')),
		];
	} finally {
		await context.close();
	}
}

const server = await serve();
const address = server.address();
if (address === null || typeof address === 'string') throw new TypeError('the server has no port');
const base = `http://127.0.0.1:${address.port}`;
const browser = await chromium.launch();
const ids = await storyIds();
const looks = appearances();
const jobs = ids.flatMap((id) => looks.map((look) => ({ id, look })));
const findings: Finding[] = [];
let next = 0;
await Promise.all(
	Array.from({ length: Math.min(CONCURRENCY, jobs.length) }, async () => {
		while (next < jobs.length) {
			const job = jobs[next++]!;
			findings.push(...(await audit(browser, base, job.id, job.look)));
		}
	}),
);
await browser.close();
server.close();

findings.sort((a, b) => a.story.localeCompare(b.story) || a.appearance.localeCompare(b.appearance));
const undecided = findings.filter((f) => f.kind === 'incomplete');
const byRule = new Map<string, { nodes: number; stories: Set<string> }>();
for (const f of undecided) {
	const entry = byRule.get(f.rule) ?? { nodes: 0, stories: new Set<string>() };
	entry.nodes += f.targets.length;
	entry.stories.add(f.story);
	byRule.set(f.rule, entry);
	if (process.env['AXE_VERBOSE'] === '1') {
		console.log(`undecided ${f.rule} — ${f.story} [${f.appearance}] ${f.targets.join(' | ')}`);
	}
}
for (const [rule, { nodes, stories }] of [...byRule].sort((a, b) => b[1].nodes - a[1].nodes)) {
	console.log(`undecided ${rule}: ${nodes} nodes in ${stories.size} stories`);
}
for (const f of findings.filter((x) => x.kind === 'violation')) {
	const mark = FAILING.has(f.impact) ? 'FAIL' : 'note';
	console.log(
		`${mark} ${f.impact.padEnd(8)} ${f.rule} — ${f.story} [${f.appearance}] ${f.targets.join(' | ')}`,
	);
}
const violations = findings.filter((f) => f.kind === 'violation');
const failing = violations.filter((f) => FAILING.has(f.impact));
console.log(
	`axe: ${ids.length} stories x ${looks.length} appearances (${looks.map((l) => `${l.theme}:${l.mode}`).join(', ')}): ` +
		`${failing.length} serious or critical, ${violations.length - failing.length} minor or moderate, ` +
		`${undecided.length} undecided (${byRule.size} rules)`,
);
process.exit(failing.length > 0 ? 1 : 0);
