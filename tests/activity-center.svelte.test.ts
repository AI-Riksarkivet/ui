// @vitest-environment happy-dom
import { mount, tick, unmount } from 'svelte';
import { afterEach, expect, test, vi } from 'vitest';
import { ActivityCenter, type ActivityEntry } from '../src/lib/components/activity-center/index.js';

let mounted: ReturnType<typeof mount> | null = null;
afterEach(async () => {
	if (mounted) await unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
});

const NOW = new Date(2026, 10, 7, 9, 30).getTime();
const at = (day: number, hour: number, minute = 0) =>
	new Date(2026, 10, day, hour, minute).getTime();

const ENTRIES: ActivityEntry[] = [
	{ id: 'a', label: 'Renamed the list', at: at(7, 8, 5), outcome: 'succeeded' },
	{
		id: 'b',
		label: 'Removed a member',
		at: at(6, 23, 59),
		outcome: 'failed',
		outcomeText: 'Failed (HTTP 409)',
		detail: 'They own a list',
	},
	{ id: 'c', label: 'Shared the list', at: at(6, 10), outcome: 'unconfirmed' },
	{ id: 'd', label: 'Made the list', at: at(4, 10), outcome: 'succeeded' },
];

async function opened(props: Partial<{ entries: ActivityEntry[]; unread: number }> = {}) {
	const onopen = vi.fn();
	const onclear = vi.fn();
	mounted = mount(ActivityCenter, {
		target: document.body,
		props: { entries: ENTRIES, clock: () => NOW, onopen, onclear, ...props },
	});
	await tick();
	const bell = document.querySelector('button')!;
	const name = bell.getAttribute('aria-label');
	const count = bell.textContent.trim();
	expect(onopen).not.toHaveBeenCalled();
	bell.click();
	await vi.waitFor(() => expect(list()).not.toBeNull());
	return { onopen, onclear, name, count };
}

const list = () => document.querySelector('[role="dialog"][aria-label="Activity"]');
const clear = () =>
	[...list()!.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Clear')!;
const said = (el: Element) =>
	[...el.querySelectorAll('p, time')].map((part) => part.textContent.trim());
/** A time of day as the reader's own locale writes it. */
const clock = (when: number) =>
	new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit' }).format(when);

test('lists what was done under its day, each with how it ended and why it failed', async () => {
	const { onopen } = await opened();
	expect(onopen).toHaveBeenCalledOnce();
	await vi.waitFor(() => expect(document.activeElement).toBe(list()));
	const days = [...list()!.querySelectorAll('section')].map((day) => [
		day.getAttribute('aria-label'),
		[...day.querySelectorAll('li')].map(said),
	]);
	expect(days).toEqual([
		['Today', [['Renamed the list', clock(at(7, 8, 5)), 'Succeeded']]],
		[
			'Yesterday',
			[
				['Removed a member', clock(at(6, 23, 59)), 'Failed (HTTP 409)', 'They own a list'],
				['Shared the list', clock(at(6, 10)), 'Not confirmed'],
			],
		],
		[expect.stringContaining('4'), [['Made the list', clock(at(4, 10)), 'Succeeded']]],
	]);
});

test.for([
	[0, 'Activity', ''],
	[3, 'Activity, 3 new', '3'],
	[120, 'Activity, 99+ new', '99+'],
] as const)('the bell says how many are new: %i', async ([unread, name, count]) => {
	expect(await opened({ unread })).toMatchObject({ name, count });
});

test('Clear asks the app to empty the log, and an empty one says so and has nothing to clear', async () => {
	const { onclear } = await opened();
	clear().click();
	expect(onclear).toHaveBeenCalledOnce();
	await unmount(mounted!);
	await opened({ entries: [] });
	expect(list()!.textContent).toContain('Nothing yet');
	expect(clear().disabled).toBe(true);
});
