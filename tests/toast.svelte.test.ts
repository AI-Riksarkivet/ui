// @vitest-environment happy-dom
import { flushSync, mount, tick, unmount } from 'svelte';
import { afterEach, describe, expect, test } from 'vitest';
import { Toaster, toast } from '../src/lib/components/toast/index.js';

let mounted: ReturnType<typeof mount> | null = null;
afterEach(() => {
	toast.dismiss();
	if (mounted) unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
});

describe('a toaster', () => {
	test("draws a toast with the package's classes, not sonner's own look", async () => {
		mounted = mount(Toaster, { target: document.body, props: {} });
		flushSync();
		toast.error('The save was refused');
		await tick();
		flushSync();
		const node = document.querySelector<HTMLElement>('[data-sonner-toast]')!;
		expect(node).not.toBeNull();
		expect(node.dataset.styled).toBe('false');
		expect(node.className).toContain('bg-popover');
		expect(node.textContent).toContain('The save was refused');
	});
});
