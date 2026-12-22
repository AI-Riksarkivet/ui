// @vitest-environment happy-dom
import { createRawSnippet, flushSync, mount, unmount } from 'svelte';
import { afterEach, expect, it } from 'vitest';
import { Kbd } from '../src/lib/components/kbd/index.js';

let mounted: ReturnType<typeof mount> | null = null;
afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
});

it('is a kbd element holding the key, in the slot a tooltip makes room for', () => {
	const children = createRawSnippet(() => ({ render: () => '<span>Ctrl+S</span>' }));
	mounted = mount(Kbd, { target: document.body, props: { children } });
	flushSync();
	const cap = document.querySelector('kbd[data-slot="kbd"]');
	expect(cap?.textContent).toBe('Ctrl+S');
});
