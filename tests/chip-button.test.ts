// @vitest-environment happy-dom
import { flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CHIP_PADDING_X, ChipButton } from '../src/lib/components/chip/index.js';

let mounted: ReturnType<typeof mount> | null = null;
afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
});

function render(props: Record<string, unknown>) {
	mounted = mount(ChipButton, { target: document.body, props: { label: 'figure 3', ...props } });
	flushSync();
	return document.querySelector<HTMLButtonElement>('[data-slot="chip-button"]')!;
}

function mousedown(button: HTMLButtonElement): MouseEvent {
	const event = new MouseEvent('mousedown', { bubbles: true, cancelable: true });
	button.dispatchEvent(event);
	return event;
}

describe('a chip button', () => {
	it('is a button named by its whole label, which a press selects through onclick', () => {
		const onclick = vi.fn();
		const label = 'a marginal note in a later hand, running across the whole lower margin';
		const button = render({ label, onclick });
		expect(button.type).toBe('button');
		expect(button.textContent?.trim()).toBe(label);
		button.click();
		expect(onclick).toHaveBeenCalledOnce();
	});

	it('takes focus like any button unless told not to', () => {
		const button = render({});
		expect(button.hasAttribute('tabindex')).toBe(false);
		expect(mousedown(button).defaultPrevented).toBe(false);
	});

	it('never takes focus on a press nor from Tab when not focusable, and still hands the caller its mousedown', () => {
		const onmousedown = vi.fn();
		const button = render({ focusable: false, onmousedown });
		expect(button.tabIndex).toBe(-1);
		expect(mousedown(button).defaultPrevented).toBe(true);
		expect(onmousedown).toHaveBeenCalledOnce();
	});

	it('says it is the selected one only while it is', () => {
		const button = render({ selected: true });
		expect(button.getAttribute('aria-current')).toBe('true');
		expect(button.dataset['state']).toBe('selected');
		unmount(mounted!);
		const other = render({ selected: false });
		expect(other.hasAttribute('aria-current')).toBe(false);
		expect(other.dataset['state']).toBeUndefined();
	});

	it('pads each side by the exported constant, in pixels', () => {
		const button = render({});
		expect(button.style.paddingInline).toBe(`${CHIP_PADDING_X}px`);
	});
});
