// Fails when a file names an organisation this package must not name: in its contents (any case, the parts of the name
// joined or split by spaces, hyphens or underscores, binary files included) or in its path. The package is org-neutral;
// a consumer's or an owner's name belongs to the consumer. Every file git tracks and every untracked file `.gitignore`
// does not exclude is read, so a new file fails before it is added.
//
// Encoded content is not covered: a name inside base64, UTF-16 text or a compressed file passes.
//
// A file that must name one is listed in `scripts/forbidden-names.allow`, one path per line from the repository root
// (blank lines and lines starting with `#` are ignored), with the reason in a comment above it; the run says how many
// hits the list exempted. `make check` and the pre-commit hook (`prek.toml`, installed by `make install`) run this;
// `bun scripts/forbidden-names.ts` runs it alone.
//
// The pattern is assembled from parts so that this file does not match itself.
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const ALLOW_FILE = 'scripts/forbidden-names.allow';
const [HEAD, TAIL] = ['riks', 'arkiv'];
/** The same pattern for `git grep -E`, in POSIX classes. */
const GIT_PATTERN = `${HEAD}[[:space:]_-]*${TAIL}`;
const PATTERN = new RegExp(`${HEAD}[\\s_-]*${TAIL}`, 'i');

function git(args: string[]): { status: number; stdout: string; stderr: string } {
	const run = spawnSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
	return { status: run.status ?? 2, stdout: run.stdout, stderr: run.stderr };
}

/**
 * The matching lines (a binary file as one `Binary file <path> matches` line) of the working tree's tracked files and
 * the untracked ones `.gitignore` does not exclude, under the pathspecs. `git grep` exits 1 on no match.
 */
function grep(pathspecs: string[]): string[] {
	const run = git([
		'grep',
		'--untracked',
		'-n',
		'-i',
		'-E',
		'--no-color',
		'-e',
		GIT_PATTERN,
		'--',
		...pathspecs,
	]);
	if (run.status > 1) {
		console.error(`git grep failed: ${run.stderr.trim()}`);
		process.exit(2);
	}
	return run.stdout.split('\n').filter((line) => line !== '');
}

const allow = readFileSync(join(ROOT, ALLOW_FILE), 'utf8')
	.split('\n')
	.map((line) => line.trim())
	.filter((line) => line !== '' && !line.startsWith('#'));

const listed = git(['ls-files', '-z', '-co', '--exclude-standard']);
if (listed.status !== 0) {
	console.error(`git ls-files failed: ${listed.stderr.trim()}`);
	process.exit(2);
}
const paths = new Set(listed.stdout.split('\0').filter((p) => p !== ''));
const unknown = allow.filter((p) => !paths.has(p));
if (unknown.length > 0) {
	console.error(`${ALLOW_FILE} lists paths that are not in the repository: ${unknown.join(', ')}`);
	process.exit(2);
}

const findings: string[] = [];
let exempted = 0;
for (const path of paths) {
	if (!PATTERN.test(path)) continue;
	if (allow.includes(path)) exempted += 1;
	else findings.push(`${path}: in the file's path`);
}

// The allow-list itself may name an allowed path that holds the name; any other line of it may not.
const listsAllowedPath = (line: string): boolean => {
	const match = /^(.*?):\d+:(.*)$/.exec(line);
	return match !== null && match[1] === ALLOW_FILE && allow.includes((match[2] ?? '').trim());
};
for (const line of grep(['.', ...allow.map((p) => `:(exclude,literal)${p}`)])) {
	if (listsAllowedPath(line)) exempted += 1;
	else findings.push(line);
}
if (allow.length > 0) exempted += grep(allow.map((p) => `:(literal)${p}`)).length;

const shown = `/${PATTERN.source}/i`;
if (findings.length > 0) {
	console.error(
		`An organisation's name is forbidden in this package (${shown}). Remove it, or list the file in ${ALLOW_FILE} with the reason:`,
	);
	for (const finding of findings) console.error(`  ${finding}`);
	process.exit(1);
}
const exemptions = allow.length > 0 ? `, ${exempted} hits exempted` : '';
console.log(
	`No file names ${shown} (${paths.size} files, ${allow.length} allow-listed${exemptions}).`,
);
