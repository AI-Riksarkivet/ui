// @vitest-environment happy-dom
import { createRawSnippet, flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, test, vi } from 'vitest';
import Alert from '../src/lib/components/alert/alert.svelte';
import { ALERT_ROLE } from '../src/lib/components/alert/variants.js';

let mounted: ReturnType<typeof mount> | null = null;
afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
});

const text = createRawSnippet(() => ({ render: () => '<span>The save was refused.</span>' }));

function render(props: Record<string, unknown> = {}) {
	mounted = mount(Alert, { target: document.body, props: { children: text, ...props } });
	flushSync();
	return document.querySelector<HTMLElement>('[data-slot="alert"]')!;
}

describe('an alert', () => {
	test('a state on the page waits for a pause, whatever its tone; an outcome of an action interrupts', () => {
		expect(ALERT_ROLE).toEqual({ polite: 'status', assertive: 'alert' });
		expect(render({ variant: 'destructive' }).getAttribute('role')).toBe('status');
		unmount(mounted!);
		mounted = null;
		expect(render({ variant: 'destructive', live: 'assertive' }).getAttribute('role')).toBe(
			'alert',
		);
	});

	test('a role the caller names wins over the tone', () => {
		expect(
			render({ variant: 'info', live: 'assertive', role: 'status' }).getAttribute('role'),
		).toBe('status');
	});

	test('a dismissible alert folds away when closed and says so', () => {
		const onOpenChange = vi.fn();
		render({ dismissible: true, dismissLabel: 'Dismiss the message', onOpenChange });
		const close = document.querySelector<HTMLButtonElement>('[data-slot="alert-dismiss"]')!;
		expect(close.getAttribute('aria-label')).toBe('Dismiss the message');
		close.click();
		flushSync();
		expect(onOpenChange).toHaveBeenCalledWith(false);
		const fold = document.querySelector<HTMLElement>('[data-slot="alert-collapse"]')!;
		expect(fold.dataset.open).toBe('false');
		expect(fold.inert).toBe(true);
	});

	test('a plain alert has no fold around it', () => {
		render();
		expect(document.querySelector('[data-slot="alert-collapse"]')).toBeNull();
	});
});
