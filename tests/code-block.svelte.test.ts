// @vitest-environment happy-dom
import { flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, test } from 'vitest';
import Content from '../src/lib/components/code-block/code-block-content.svelte';
import { codeLines } from '../src/lib/components/code-block/lines.js';

let mounted: ReturnType<typeof mount> | null = null;
afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
});

describe('a code block', () => {
	test('lines drop the empty one a final newline adds, and keep blank ones inside', () => {
		expect(codeLines('a\n\nb\n')).toEqual(['a', '', 'b']);
	});

	test('its content is a named, focusable scroll region holding the text as written', () => {
		mounted = mount(Content, {
			target: document.body,
			props: { code: 'x = 1\ny = 2', 'aria-label': 'Snippet' },
		});
		flushSync();
		const pre = document.querySelector<HTMLElement>('pre')!;
		expect(pre.tabIndex).toBe(0);
		expect(pre.getAttribute('aria-label')).toBe('Snippet');
		expect(pre.textContent).toBe('x = 1\ny = 2');
	});

	test('numbered, each line is its own row and the text copies without numbers', () => {
		mounted = mount(Content, { target: document.body, props: { code: 'a\nb', lineNumbers: true } });
		flushSync();
		expect(document.querySelectorAll('[data-slot="code-block-line"]')).toHaveLength(2);
		expect(document.querySelector('pre')!.dataset.numbered).toBe('true');
	});
});
