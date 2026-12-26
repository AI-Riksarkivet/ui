// @vitest-environment happy-dom
import type { Window } from 'happy-dom';
import type { LayoutConfig } from 'horizon-layout';
import { mount, tick, unmount } from 'svelte';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { docked, homeOf, type Arranged } from '../src/lib/components/dock/index.js';
import { bring, tabsOf } from '../src/lib/components/dock/layout.js';
import { hiddenUntilStyled } from '../src/lib/components/dock/popout-styles.js';
import DockHost from './fixtures/dock-host.svelte';

const BOTH: LayoutConfig = {
	root: {
		direction: 'horizontal',
		views: [
			{ tabs: ['list'], activeTabIndex: 0 },
			{ tabs: ['log'], activeTabIndex: 0 },
		],
		splitPoints: [0.5],
	},
};

// Every browser's style declaration is iterable, which the library's copy of the theme relies on; this DOM's is not.
CSSStyleDeclaration.prototype[Symbol.iterator] ??= Array.prototype[Symbol.iterator];

let mounted: ReturnType<typeof mount> | null = null;
afterEach(async () => {
	if (mounted) await unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
	vi.restoreAllMocks();
});

const button = (name: string) =>
	[...document.querySelectorAll('button')].find(
		(b) => (b.getAttribute('aria-label') ?? b.textContent.trim()) === name,
	);
const panel = (id: string) => document.querySelector<HTMLElement>(`[data-dock-panel="${id}"]`);
const items = () => [...document.querySelectorAll<HTMLElement>('[role="menuitem"]')];
const describes = (el: Element) =>
	(el.getAttribute('aria-describedby') ?? '')
		.split(' ')
		.map((id) => document.getElementById(id)?.textContent.trim())
		.filter(Boolean)
		.join(' ');

async function render(
	layout: LayoutConfig,
	props: Partial<{
		main: string;
		bring: (at: Arranged, id: string, beside?: string) => Arranged;
		onfollow: (href: string) => void;
	}> = {},
) {
	const seen: Arranged[] = [];
	const host = mount(DockHost, {
		target: document.body,
		props: { initial: docked(layout), onchange: (at: Arranged) => seen.push(at), ...props },
	});
	mounted = host;
	await tick();
	await tick();
	return { host, at: () => seen.at(-1)! };
}

/** The menu of the first group, open. */
async function openMenu(): Promise<void> {
	const trigger = button('Open a panel')!;
	trigger.focus();
	trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
	await vi.waitFor(() => expect(items()).toHaveLength(3));
}

test('the menu lists every panel under its heading with what it is for, how it stands, or why it cannot be opened', async () => {
	const { host, at } = await render(BOTH);
	await openMenu();
	const groups = [...document.querySelectorAll('[role="group"][aria-label]')].filter((g) =>
		g.querySelector('[role="menuitem"]'),
	);
	expect(groups.map((g) => g.getAttribute('aria-label'))).toEqual(['Items', 'History']);
	expect(items().map((item) => [item.getAttribute('aria-label'), describes(item)])).toEqual([
		['List', 'shown every item'],
		['Map', 'it has no places'],
		['Log', 'Set up…'],
	]);

	items()[1]!.click();
	await tick();
	expect(items()).toHaveLength(3);
	document.activeElement!.dispatchEvent(
		new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }),
	);
	await vi.waitFor(() => expect(items()).toHaveLength(0));
	expect(at()).toBeUndefined();
	await openMenu();

	const list = button('First');
	host.allow();
	await tick();
	expect(button('First')).toBe(list);
	items()[1]!.click();
	await vi.waitFor(() => expect(panel('map')).not.toBeNull());
	expect(tabsOf(at().layout.root)).toEqual(['list', 'map', 'log']);
});

test('the app’s own way of opening a panel is asked, with the group it was asked for from', async () => {
	const asked = vi.fn(bring<Arranged>);
	await render({ root: { tabs: ['list'], activeTabIndex: 0 } }, { bring: asked });
	await openMenu();
	items()[2]!.click();
	await vi.waitFor(() => expect(panel('log')).not.toBeNull());
	expect(asked.mock.calls.map(([, id, beside]) => [id, beside])).toEqual([['log', 'list']]);
});

test('closing a panel gives its focus to the main one, and closing the last leaves the dock to open one from', async () => {
	await render(BOTH, { main: 'list' });
	button('Close Log')!.focus();
	button('Close Log')!.click();
	await vi.waitFor(() => expect(document.activeElement).toBe(panel('list')));
	expect(panel('log')).toBeNull();

	button('Close List')!.click();
	await vi.waitFor(() => expect(document.body.textContent).toContain('No panel is open.'));
	expect(button('Map')!.getAttribute('aria-disabled')).toBe('true');
	button('Log')!.click();
	await vi.waitFor(() => expect(panel('log')).not.toBeNull());
});

test('a maximized panel stands alone until restored, and the reader is left where they were in the others', async () => {
	const { host } = await render(BOTH);
	const list = panel('list')!;
	list.scrollTop = 40;
	button('Second')!.focus();

	await host.handle().maximize('log');
	expect(panel('list')).toBeNull();
	expect(document.activeElement).toBe(panel('log'));

	button('Restore')!.focus();
	button('Restore')!.click();
	await vi.waitFor(() => expect(panel('list')).not.toBeNull());
	expect(panel('list')).not.toBe(list);
	expect(panel('list')!.scrollTop).toBe(40);
	expect(document.activeElement).toBe(button('Second'));
});

test('a panel the app no longer gives leaves the arrangement and its home, the rest staying drawn, and one given again opens as any other', async () => {
	const { host, at } = await render(BOTH, { main: 'list' });
	button('Pop out List')!.click();
	await vi.waitFor(() => expect(panel('list')).toBeNull());
	host.give(['list', 'map']);
	await vi.waitFor(() =>
		expect(document.body.textContent).toContain('Every open panel is in its own window.'),
	);
	expect(homeOf(at())).toEqual({ root: { tabs: ['list'], activeTabIndex: 0 } });

	host.give(['log', 'map']);
	await vi.waitFor(() => expect(document.body.textContent).toContain('No panel is open.'));
	expect(at()).toEqual(docked({}));

	host.give(['list', 'map', 'log']);
	await tick();
	button('Log')!.click();
	await vi.waitFor(() => expect(panel('log')).not.toBeNull());
	host.handle().bring('list');
	await vi.waitFor(() => expect(panel('list')).not.toBeNull());
	button('First')!.focus();
	host.give(['log']);
	await vi.waitFor(() => expect(document.activeElement).toBe(panel('log')));
	expect(at()).toEqual(docked({ root: { tabs: ['log'], activeTabIndex: 0 } }));
});

describe('a panel in a window of its own', () => {
	// The DOM the test runs in would follow a link itself, and move the page of the test with it.
	beforeEach(() => {
		const { navigation } = (window as unknown as Window).happyDOM.settings;
		navigation.disableMainFrameNavigation = true;
		navigation.disableFallbackToSetURL = true;
	});

	/** The window `id`'s panel was popped out into, once it is drawn there. */
	async function poppedOut(title: string, id: string): Promise<typeof window> {
		const opening = vi.spyOn(window, 'open');
		button(`Pop out ${title}`)!.click();
		await vi.waitFor(() => expect(panel(id)).toBeNull());
		const popout = opening.mock.results.at(-1)!.value as typeof window;
		await vi.waitFor(() =>
			expect(popout.document.querySelector(`[data-dock-panel="${id}"]`)).not.toBeNull(),
		);
		return popout;
	}

	/** An element in another window's document, as a popped-out panel is. */
	function foreign(html: string): HTMLElement {
		const doc = document.implementation.createHTMLDocument();
		doc.body.innerHTML = html;
		return doc.body;
	}

	test.for([
		['a link of the app', '<a href="/tables/1"><b>t</b></a>', {}, true],
		['one with a target of its own', '<a href="/tables/1" target="_blank"><b>t</b></a>', {}, false],
		['a download', '<a href="/tables/1" download><b>t</b></a>', {}, false],
		['one of another origin', '<a href="https://example.org/"><b>t</b></a>', {}, false],
		[
			'a click that asks for another tab',
			'<a href="/tables/1"><b>t</b></a>',
			{ ctrlKey: true },
			false,
		],
	] as const)(
		'has the page follow a link of the app alone: %s',
		async ([, html, keys, followed]) => {
			const onfollow = vi.fn();
			await render(BOTH, { onfollow });
			const popout = await poppedOut('List', 'list');
			// Where a dialog the panel opens stands: in the window's body, beside the panel.
			const dialog = popout.document.createElement('div');
			dialog.innerHTML = html;
			popout.document.body.append(dialog);
			const link = dialog.querySelector('a')!;
			link.href = new URL(link.getAttribute('href')!, location.href).href;
			const event = new MouseEvent('click', { bubbles: true, cancelable: true, ...keys });
			dialog.querySelector('b')!.dispatchEvent(event);
			expect(event.defaultPrevented).toBe(followed);
			expect(onfollow.mock.calls).toEqual(followed ? [[link.href]] : []);
		},
	);

	test('is drawn there outside the page, stays there with the dock empty, and comes back where it stood, mounted anew with the focus', async () => {
		const { at } = await render(BOTH);
		const before = panel('list');
		const list = await poppedOut('List', 'list');
		const log = await poppedOut('Log', 'log');
		expect(document.body.textContent).toContain('Every open panel is in its own window.');
		expect(list.document.body.textContent).toContain('First');

		log.dispatchEvent(new Event('pagehide'));
		await vi.waitFor(() => expect(document.activeElement).toBe(panel('log')));
		list.dispatchEvent(new Event('pagehide'));
		await vi.waitFor(() => expect(document.activeElement).toBe(panel('list')));
		expect(panel('list')).not.toBe(before);
		expect(at()).toEqual(docked(BOTH));
	});

	test('is hidden until its window’s stylesheets have loaded or failed', async () => {
		const node = foreign('<link rel="stylesheet"><link rel="stylesheet"><div></div>');
		const [first, second] = node.querySelectorAll('link');
		const div = node.querySelector('div')!;
		hiddenUntilStyled(div);
		expect(div.hidden).toBe(true);
		first!.dispatchEvent(new Event('load'));
		await tick();
		expect(div.hidden).toBe(true);
		second!.dispatchEvent(new Event('error'));
		await vi.waitFor(() => expect(div.hidden).toBe(false));
	});
});
