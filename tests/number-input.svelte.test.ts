// @vitest-environment happy-dom
import { flushSync, mount, unmount } from 'svelte';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import NumberInput from '../src/lib/components/number-input/number-input.svelte';

let mounted: ReturnType<typeof mount> | null = null;
beforeEach(() => vi.useFakeTimers());
afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
	vi.useRealTimers();
});

function render(props: Record<string, unknown>) {
	const onchange = vi.fn();
	mounted = mount(NumberInput, {
		target: document.body,
		props: { 'aria-label': 'People', onchange, ...props },
	});
	flushSync();
	const field = document.querySelector<HTMLInputElement>('input')!;
	const button = (name: string) =>
		document.querySelector<HTMLButtonElement>(
			`button[data-step="${name === 'Increase' ? 'stepUp' : 'stepDown'}"]`,
		)!;
	const press = (name: string, kind: string) => {
		button(name).dispatchEvent(new PointerEvent(kind, { button: 0, bubbles: true }));
		flushSync();
	};
	return { field, button, press, onchange };
}

describe('a number field', () => {
	test('is moved by a step with either button, which turns off at the limit it leads to', () => {
		const { field, button, press } = render({ value: 4, min: 1, max: 5 });

		press('Increase', 'pointerdown');
		press('Increase', 'pointerup');
		expect(field.value).toBe('5');
		expect(button('Increase').disabled).toBe(true);

		press('Decrease', 'pointerdown');
		press('Decrease', 'pointerup');
		expect(field.value).toBe('4');
		expect(button('Increase').disabled).toBe(false);
	});

	test('goes on stepping while a button is held, until it is let go or the limit is reached, and is changed once', () => {
		const { field, press, onchange } = render({ value: 1, min: 1, max: 9 });

		press('Increase', 'pointerdown');
		expect(field.value).toBe('2');
		vi.advanceTimersByTime(399);
		expect(field.value).toBe('2');
		vi.advanceTimersByTime(1 + 2 * 60);
		expect(field.value).toBe('5');
		expect(onchange).not.toHaveBeenCalled();
		press('Increase', 'pointerup');
		expect(onchange).toHaveBeenCalledTimes(1);
		vi.advanceTimersByTime(1000);
		expect(field.value).toBe('5');

		// Held to its limit, where the button turns off and is told of no pointer let go.
		press('Increase', 'pointerdown');
		vi.advanceTimersByTime(5000);
		expect(field.value).toBe('9');
		expect(onchange).toHaveBeenCalledTimes(2);
	});

	test('empty steps from nothing to its least, and a press with no pointer steps and changes it once', () => {
		const { field, button, onchange } = render({ value: null, min: 1, max: 5 });
		expect(field.value).toBe('');
		expect(button('Increase').disabled).toBe(false);
		expect(button('Decrease').disabled).toBe(false);

		button('Increase').click();
		flushSync();
		expect(field.value).toBe('1');
		expect(onchange).toHaveBeenCalledTimes(1);
		expect(button('Decrease').disabled).toBe(true);
	});
});
