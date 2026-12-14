// @vitest-environment happy-dom
import { createRawSnippet, flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, test } from 'vitest';
import Empty from '../src/lib/components/empty/empty.svelte';
import EmptyMedia from '../src/lib/components/empty/empty-media.svelte';

let mounted: ReturnType<typeof mount> | null = null;
afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
});

const glyph = createRawSnippet(() => ({ render: () => '<svg></svg>' }));

describe('an empty state', () => {
	test('carries its layout, alignment and size for its parts to read', () => {
		mounted = mount(Empty, {
			target: document.body,
			props: { layout: 'horizontal', align: 'start', size: 'sm' },
		});
		flushSync();
		const root = document.querySelector<HTMLElement>('[data-slot="empty"]')!;
		expect(root.dataset).toMatchObject({ layout: 'horizontal', align: 'start', size: 'sm' });
	});

	test('its media is decoration a screen reader skips', () => {
		mounted = mount(EmptyMedia, {
			target: document.body,
			props: { variant: 'icon', children: glyph },
		});
		flushSync();
		expect(document.querySelector('[data-slot="empty-media"]')!.getAttribute('aria-hidden')).toBe(
			'true',
		);
	});
});
