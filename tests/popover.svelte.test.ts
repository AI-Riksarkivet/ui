// @vitest-environment happy-dom
import { flushSync, mount, unmount } from 'svelte';
import { afterEach, expect, test, vi } from 'vitest';
import PopoverHost from './fixtures/popover-host.svelte';

const field = () => document.querySelector<HTMLElement>('[aria-label="Least"]');
const named = (selector: string) => document.querySelector<HTMLElement>(selector)!;
const search = () => named('[aria-label="Search"]');
const trigger = () => named('button');

let mounted: ReturnType<typeof mount> | null = null;
afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
	vi.useRealTimers();
});

/** Past every moment bits-ui waits: after it opened or closed before it hears a press, and after a press before it acts. */
const settled = () => vi.advanceTimersByTimeAsync(100);

async function opened(): Promise<void> {
	vi.useFakeTimers();
	mounted = mount(PopoverHost, { target: document.body });
	flushSync();
	trigger().focus();
	trigger().click();
	await settled();
	expect(document.activeElement).toBe(field());
}

test.for([
	['a field takes the focus it is pressed for', search, undefined, search],
	[
		'a button whose click gives the focus on',
		() => named('button:nth-of-type(2)'),
		() => search().focus(),
		search,
	],
	['a text takes no focus, so the trigger has it', () => named('p'), undefined, trigger],
] as const)('a popover closed by a press outside: %s', async ([, pressed, click, holder]) => {
	await opened();
	const el = pressed();
	el.dispatchEvent(
		new PointerEvent('pointerdown', { bubbles: true, button: 0, clientX: 500, clientY: 500 }),
	);
	if (el.tabIndex >= 0) el.focus();
	click?.();
	expect(document.activeElement).toBe(field());
	await settled();
	expect(field()).toBeNull();
	expect(document.activeElement).toBe(holder());
});

test('a popover closed by Escape gives the focus back to its trigger', async () => {
	await opened();
	document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
	await settled();
	expect(field()).toBeNull();
	expect(document.activeElement).toBe(trigger());
});
