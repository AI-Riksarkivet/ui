// @vitest-environment happy-dom
import { flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, test } from 'vitest';
import Spinner from '../src/lib/components/spinner/spinner.svelte';

let mounted: ReturnType<typeof mount> | null = null;
afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
});

function render(props: Record<string, unknown>) {
	mounted = mount(Spinner, { target: document.body, props });
	flushSync();
	return document.querySelector<HTMLElement>('[data-slot="spinner"]')!;
}

describe('a spinner', () => {
	test('is a status region that is on the page empty, and then says what is loading', async () => {
		const status = render({ label: 'Loading members' });
		expect(status.getAttribute('role')).toBe('status');
		// A name on the region is not read when it changes; text added to a region already there is.
		expect(status.hasAttribute('aria-label')).toBe(false);
		expect(status.textContent?.trim()).toBe('');
		await new Promise((resolve) => requestAnimationFrame(resolve));
		flushSync();
		const words = status.querySelector('[data-slot="spinner-label"]')!;
		expect(words.textContent).toBe('Loading members');
		expect(words.classList.contains('sr-only')).toBe(true);
	});

	test('a shown label is the same words, on screen', async () => {
		const status = render({ label: 'Reading the members…', showLabel: true });
		await new Promise((resolve) => requestAnimationFrame(resolve));
		flushSync();
		const words = status.querySelector('[data-slot="spinner-label"]')!;
		expect(words.textContent).toBe('Reading the members…');
		expect(words.classList.contains('sr-only')).toBe(false);
	});
});
