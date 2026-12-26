// @vitest-environment happy-dom
import { flushSync, mount, unmount } from 'svelte';
import { afterEach, expect, test, vi } from 'vitest';
import PopoverHost from './fixtures/popover-host.svelte';

let mounted: ReturnType<typeof mount> | null = null;
afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
});

test('a popover closed by a press outside leaves the focus where the press gave it, and closed otherwise gives it back', async () => {
	mounted = mount(PopoverHost, { target: document.body });
	flushSync();
	const [trigger, run] = [...document.querySelectorAll('button')];
	const search = document.querySelector<HTMLElement>('[aria-label="Search"]')!;
	const layers = globalThis as unknown as { bitsDismissableLayers: Map<unknown, unknown> };
	const field = () => document.querySelector<HTMLElement>('[aria-label="Least"]');
	const open = async () => {
		trigger!.focus();
		trigger!.click();
		await vi.waitFor(() => expect(document.activeElement).toBe(field()));
		// bits-ui listens for a press outside only from a moment after it opened; one before that is nobody's.
		await vi.waitFor(() => expect(layers.bitsDismissableLayers.size).toBe(1));
	};
	/** A press on `el`, which the browser gives the focus where it can take it; `then` is what its own click does. */
	const press = async (el: HTMLElement, then?: () => void) => {
		await open();
		el.dispatchEvent(
			new PointerEvent('pointerdown', { bubbles: true, button: 0, clientX: 500, clientY: 500 }),
		);
		if (el.tabIndex >= 0) el.focus();
		then?.();
		expect(document.activeElement).toBe(field());
		await vi.waitFor(() => expect(field()).toBeNull());
	};

	await press(search);
	expect(document.activeElement).toBe(search);

	await press(run!, () => search.focus());
	expect(document.activeElement).toBe(search);

	// A text takes no focus, so nothing but the trigger can have it.
	await press(document.querySelector('p')!);
	expect(document.activeElement).toBe(trigger);

	await open();
	document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
	await vi.waitFor(() => expect(field()).toBeNull());
	expect(document.activeElement).toBe(trigger);
});
