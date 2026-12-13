// @vitest-environment happy-dom
import { flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import { StatusMark } from '../src/lib/components/status-mark/index.js';

let mounted: ReturnType<typeof mount> | null = null;
afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
});

function render(props: Record<string, unknown>) {
	if (mounted) unmount(mounted);
	mounted = mount(StatusMark, { target: document.body, props });
	flushSync();
	return document.querySelector<HTMLSpanElement>('[data-slot="status-mark"]')!;
}

describe('a status mark', () => {
	it('says its status in a word that is read and not shown, the square hidden', () => {
		const mark = render({ tone: 'destructive', label: 'Rejected' });
		expect(mark.hasAttribute('aria-hidden')).toBe(false);
		const word = mark.querySelector('.sr-only');
		expect(word?.textContent).toBe('Rejected');
		expect(
			mark.querySelector('[data-slot="status-mark-square"]')?.getAttribute('aria-hidden'),
		).toBe('true');
	});

	it('is decoration, saying nothing, when the caller says the status elsewhere', () => {
		const mark = render({ tone: 'success' });
		expect(mark.getAttribute('aria-hidden')).toBe('true');
		expect(mark.textContent?.trim()).toBe('');
	});

	it('names its tone for a caller to target', () => {
		expect(render({ tone: 'warning', label: 'Proposed' }).dataset['tone']).toBe('warning');
		expect(render({}).dataset['tone']).toBe('neutral');
	});
});
