// @vitest-environment happy-dom
import { flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, test, vi } from 'vitest';
import SearchInput from '../src/lib/components/search-input/search-input.svelte';

let mounted: ReturnType<typeof mount> | null = null;
afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
});

function render(value: string) {
	const onValueChange = vi.fn();
	const heard = vi.fn();
	document.body.addEventListener('keydown', heard, { once: true });
	mounted = mount(SearchInput, {
		target: document.body,
		props: { label: 'Search datasets', value, onValueChange },
	});
	flushSync();
	const field = document.querySelector<HTMLInputElement>('input[type="search"]')!;
	const clear = () => document.querySelector<HTMLButtonElement>('button');
	const escape = () => {
		const event = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
		field.dispatchEvent(event);
		flushSync();
		return event;
	};
	return { onValueChange, field, clear, escape };
}

describe('a search field', () => {
	test('is named, and is cleared by its button, which gives the focus back to it', () => {
		const { onValueChange, field, clear } = render('letters');
		expect(field.getAttribute('aria-label')).toBe('Search datasets');
		expect(clear()?.getAttribute('aria-label')).toBe('Clear the search');

		clear()!.click();
		flushSync();

		expect(field.value).toBe('');
		expect(onValueChange).toHaveBeenLastCalledWith('');
		expect(document.activeElement).toBe(field);
		// Nothing to clear, no button.
		expect(clear()).toBeNull();
	});

	test('Escape clears a search, and an empty field leaves Escape to whatever holds it', () => {
		const { onValueChange, field, escape } = render('letters');

		expect(escape().defaultPrevented).toBe(true);
		expect(field.value).toBe('');
		expect(onValueChange).toHaveBeenCalledExactlyOnceWith('');

		expect(escape().defaultPrevented).toBe(false);
	});
});
