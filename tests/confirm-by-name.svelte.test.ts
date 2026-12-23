// @vitest-environment happy-dom
import { flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, test, vi } from 'vitest';
import ConfirmByName from '../src/lib/components/confirm-by-name/confirm-by-name.svelte';
import { namesMatch } from '../src/lib/components/confirm-by-name/match.js';

let mounted: ReturnType<typeof mount> | null = null;
afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
});

describe('a confirm by name', () => {
	test('arms only on the exact name, ends trimmed', () => {
		expect(namesMatch('sales', 'sales')).toBe(true);
		expect(namesMatch('  sales ', 'sales')).toBe(true);
		expect(namesMatch('Sales', 'sales')).toBe(false);
		expect(namesMatch('sal es', 'sales')).toBe(false);
		expect(namesMatch('', '')).toBe(false);
	});

	test('its action waits for the typed name, and confirms once it matches', () => {
		const onconfirm = vi.fn();
		mounted = mount(ConfirmByName, {
			target: document.body,
			props: {
				open: true,
				title: 'Drop table sales',
				name: 'sales',
				actionLabel: 'Drop table',
				onconfirm,
			},
		});
		flushSync();
		const field = document.querySelector<HTMLInputElement>('[data-slot="confirm-by-name"] input')!;
		const label = document.querySelector(`label[for="${field.id}"]`)!;
		expect(label.textContent).toContain('sales');
		const action = document.querySelector<HTMLButtonElement>(
			'[data-slot="confirm-by-name-action"]',
		)!;
		expect(action.disabled).toBe(true);
		field.value = 'sale';
		field.dispatchEvent(new Event('input', { bubbles: true }));
		flushSync();
		expect(action.disabled).toBe(true);
		field.value = 'sales';
		field.dispatchEvent(new Event('input', { bubbles: true }));
		flushSync();
		expect(action.disabled).toBe(false);
		action.click();
		flushSync();
		expect(onconfirm).toHaveBeenCalledTimes(1);
	});

	test('stays open on Escape while the request it sent runs, and closes on it after', async () => {
		const props = $state({
			open: true,
			onOpenChange: vi.fn((open: boolean) => (props.open = open)),
			title: 'Drop table sales',
			name: 'sales',
			actionLabel: 'Drop table',
			busy: true,
			onconfirm: vi.fn(),
		});
		mounted = mount(ConfirmByName, { target: document.body, props });
		const escape = async () => {
			// bits-ui listens for the key from the next turn on.
			await new Promise((done) => setTimeout(done));
			document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
			await new Promise((done) => setTimeout(done));
		};
		await escape();
		expect(props.onOpenChange).not.toHaveBeenCalled();
		props.busy = false;
		await escape();
		expect(props.onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
	});

	test('closed by its caller and opened again, it waits for the name again', () => {
		const props = $state({
			open: true,
			title: 'Delete rows',
			name: 'sales',
			actionLabel: 'Delete rows',
			onconfirm: vi.fn(),
		});
		mounted = mount(ConfirmByName, { target: document.body, props });
		flushSync();
		const field = () =>
			document.querySelector<HTMLInputElement>('[data-slot="confirm-by-name"] input')!;
		field().value = 'sales';
		field().dispatchEvent(new Event('input', { bubbles: true }));
		flushSync();
		// The caller closes it (a write that landed), then a second delete opens it.
		props.open = false;
		flushSync();
		props.open = true;
		flushSync();
		expect(field().value).toBe('');
		const action = document.querySelector<HTMLButtonElement>(
			'[data-slot="confirm-by-name-action"]',
		)!;
		expect(action.disabled).toBe(true);
	});
});
