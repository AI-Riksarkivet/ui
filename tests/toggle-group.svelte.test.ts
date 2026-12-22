// @vitest-environment happy-dom
import { flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, test, vi } from 'vitest';
import ToggleGroupHost from './fixtures/toggle-group-host.svelte';

let mounted: ReturnType<typeof mount> | null = null;
afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
});

function render() {
	const onValueChange = vi.fn();
	mounted = mount(ToggleGroupHost, { target: document.body, props: { onValueChange } });
	flushSync();
	const item = (name: string) =>
		[...document.querySelectorAll<HTMLButtonElement>('[role="radio"]')].find(
			(el) => el.textContent?.trim() === name,
		)!;
	return { onValueChange, item };
}

describe('a toggle group', () => {
	test('is one named choice, and a press moves it', () => {
		const { onValueChange, item } = render();
		const group = document.querySelector('[role="radiogroup"]')!;
		expect(group.getAttribute('aria-label')).toBe('Show as');
		expect(item('Gallery').getAttribute('aria-checked')).toBe('true');

		item('List').click();
		flushSync();

		expect(onValueChange).toHaveBeenCalledExactlyOnceWith('list');
		expect(item('List').getAttribute('aria-checked')).toBe('true');
		expect(item('Gallery').getAttribute('aria-checked')).toBe('false');
	});

	test('a press on the chosen one keeps it: one is always chosen', () => {
		const { onValueChange, item } = render();

		item('Gallery').click();
		flushSync();

		expect(item('Gallery').getAttribute('aria-checked')).toBe('true');
		expect(onValueChange).not.toHaveBeenCalled();
	});
});
