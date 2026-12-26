// @vitest-environment happy-dom
import { flushSync, mount, tick, unmount } from 'svelte';
import { afterEach, describe, expect, test, vi } from 'vitest';
import CommandHost from './fixtures/command-host.svelte';

let mounted: ReturnType<typeof mount> | null = null;
afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
});

describe('a command whose caller searches itself', () => {
	test('marks the first of the rows left when the marked one goes, so Enter runs it', async () => {
		const onselect = vi.fn();
		const props = $state({ rows: ['accords', 'orders', 'orders_old'], onselect });
		mounted = mount(CommandHost, { target: document.body, props });
		flushSync();
		const search = document.querySelector<HTMLInputElement>('[data-slot="command-input"]')!;
		const chosen = () =>
			document.querySelector('[data-slot="command-item"][data-selected]')?.textContent?.trim();
		await vi.waitFor(() => expect(chosen()).toBe('accords'));

		search.value = 'ord';
		search.dispatchEvent(new Event('input', { bubbles: true }));
		await tick();
		await tick();
		props.rows = ['orders', 'orders_old'];

		await vi.waitFor(() => expect(chosen()).toBe('orders'));
		search.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
		expect(onselect).toHaveBeenCalledExactlyOnceWith('orders');
	});

	test('says aloud what stands in the place of rows: what is read, then what was searched for', async () => {
		const props = $state({ rows: ['accords'], onselect: vi.fn(), reading: true });
		mounted = mount(CommandHost, { target: document.body, props });
		flushSync();
		const spoken = () => document.querySelector('[role="status"]')?.textContent;
		await vi.waitFor(() => expect(spoken()).toBe('1 table available.'));

		const search = document.querySelector<HTMLInputElement>('[data-slot="command-input"]')!;
		search.value = 'zzz';
		search.dispatchEvent(new Event('input', { bubbles: true }));
		props.rows = [];
		await vi.waitFor(() => expect(spoken()).toBe('Reading the tables…'));

		props.reading = false;
		await vi.waitFor(() => expect(spoken()).toBe('No table matches “zzz”.'));
		expect(document.querySelector('[data-slot="command-empty"]')?.textContent?.trim()).toBe(
			spoken(),
		);
	});
});
