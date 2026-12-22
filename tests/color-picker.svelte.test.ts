// @vitest-environment happy-dom
import { flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, test, vi } from 'vitest';
import ColorPanel from '../src/lib/components/color-picker/color-panel.svelte';
import { hexToHsv, hsvToHex, parseHex } from '../src/lib/components/color-picker/hsv.js';

let mounted: ReturnType<typeof mount> | null = null;
afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
});

function render(props: Record<string, unknown>) {
	const onValueChange = vi.fn();
	const onAlphaChange = vi.fn();
	mounted = mount(ColorPanel, {
		target: document.body,
		props: { label: 'Colour of letter', onValueChange, onAlphaChange, ...props },
	});
	flushSync();
	const slider = (name: string) =>
		document.querySelector<HTMLElement>(`[role="slider"][aria-label="${name}"]`)!;
	const press = (on: HTMLElement, key: string, shiftKey = false) => {
		on.dispatchEvent(new KeyboardEvent('keydown', { key, shiftKey, bubbles: true }));
		flushSync();
	};
	const hex = document.querySelector<HTMLInputElement>('input[aria-label="Hex"]')!;
	const type = (text: string) => {
		hex.value = text;
		hex.dispatchEvent(new Event('input', { bubbles: true }));
		flushSync();
	};
	return { onValueChange, onAlphaChange, slider, press, hex, type };
}

describe('a colour as hue, saturation and brightness', () => {
	test('is the same colour again as its hex', () => {
		for (const hex of ['#e6550d', '#3182bd', '#31a354', '#c51b8a', '#17becf', '#010203', '#ffffff'])
			expect(hsvToHex(hexToHsv(hex)!)).toBe(hex);
	});

	test('is read as a person writes it, and nothing else is a colour', () => {
		expect(['#E6550D', 'e6550d', ' #fA0 '].map(parseHex)).toEqual([
			'#e6550d',
			'#e6550d',
			'#ffaa00',
		]);
		expect(['', '#12', '#12345', 'red', '#gggggg'].map(parseHex)).toEqual([
			null,
			null,
			null,
			null,
			null,
		]);
	});
});

describe('a colour panel', () => {
	test('applies a hex as it is complete, and leaves the colour alone while it is not one', () => {
		const { onValueChange, hex, type } = render({ value: '#e6550d' });
		expect(hex.value).toBe('#e6550d');

		type('#31a35');
		expect(hex.getAttribute('aria-invalid')).toBe('true');
		expect(onValueChange).not.toHaveBeenCalled();
		type('#31a354');
		expect(onValueChange).toHaveBeenCalledExactlyOnceWith('#31a354');
		expect(hex.getAttribute('aria-invalid')).toBeNull();

		// What is no colour goes when the field is left, and the colour stands.
		const leave = () => {
			hex.dispatchEvent(new FocusEvent('blur'));
			flushSync();
		};
		type('nothing');
		leave();
		expect(hex.value).toBe('#31a354');

		// Three digits are a colour once it is left: until then they may be the start of six.
		type('fa0');
		expect(onValueChange).toHaveBeenCalledOnce();
		leave();
		expect(onValueChange).toHaveBeenLastCalledWith('#ffaa00');
	});

	test('its area moves by the arrows, saturation across and brightness up, by ten with Shift', () => {
		const { onValueChange, slider, press } = render({ value: '#ff0000' });
		const area = slider('Saturation and brightness');
		expect(area.getAttribute('aria-valuetext')).toBe('Saturation 100%, brightness 100%');

		press(area, 'ArrowLeft', true);
		press(area, 'ArrowDown');

		expect(area.getAttribute('aria-valuetext')).toBe('Saturation 90%, brightness 99%');
		expect(onValueChange).toHaveBeenLastCalledWith(hsvToHex({ h: 0, s: 90, v: 99 }));
	});

	test('a colour taken down to grey keeps the hue it had', () => {
		const { slider, press } = render({ value: '#00ff00' });
		const area = slider('Saturation and brightness');

		for (let i = 0; i < 10; i++) press(area, 'ArrowLeft', true);

		expect(area.getAttribute('aria-valuetext')).toBe('Saturation 0%, brightness 100%');
		expect(slider('Hue').getAttribute('aria-valuenow')).toBe('120');
	});

	test('a ready colour is one of a named set, and choosing it is choosing the colour', () => {
		const { onValueChange } = render({
			value: '#e6550d',
			swatches: [
				{ value: '#e6550d', label: 'letter' },
				{ value: '#3182bd', label: 'map' },
				// Two things of one colour are one colour to choose.
				{ value: '#3182BD', label: 'stamp' },
			],
		});
		const ready = [...document.querySelectorAll<HTMLInputElement>('fieldset input[type="radio"]')];
		expect(ready.map((one) => [one.getAttribute('aria-label'), one.checked])).toEqual([
			['letter', true],
			['map, stamp', false],
		]);

		ready[1]!.click();
		flushSync();

		expect(onValueChange).toHaveBeenCalledExactlyOnceWith('#3182bd');
	});

	test('of things of several colours marks none, and gives them all the one chosen, black too', () => {
		const { onValueChange, hex, type } = render({
			value: '',
			swatches: [{ value: '#000000', label: 'letter' }, { value: '#3182bd' }],
		});
		const ready = [...document.querySelectorAll<HTMLInputElement>('fieldset input[type="radio"]')];
		expect(ready.map((one) => one.checked)).toEqual([false, false]);
		expect(hex.value).toBe('');

		type('#000000');

		expect(onValueChange).toHaveBeenCalledExactlyOnceWith('#000000');
		expect(ready.map((one) => one.checked)).toEqual([true, false]);
	});

	test('starts from a full colour where none is given, so a hue chosen is that hue', () => {
		const { onValueChange, slider, press } = render({ value: '' });
		const point = () => document.querySelector('[data-slot="color-panel-area"] > span');
		expect(point()).toBeNull();

		press(slider('Hue'), 'End');
		press(slider('Hue'), 'ArrowLeft');

		expect(onValueChange).toHaveBeenLastCalledWith(hsvToHex({ h: 359, s: 100, v: 100 }));
		expect(point()).not.toBeNull();
	});

	test('has an opacity only where it is given one', () => {
		expect(render({ value: '#e6550d' }).slider('Opacity')).toBeNull();
		unmount(mounted!);

		const { onAlphaChange, slider, press } = render({ value: '#e6550d', alpha: 0.5 });
		expect(slider('Opacity').getAttribute('aria-valuetext')).toBe('50%');
		press(slider('Opacity'), 'ArrowRight');

		expect(onAlphaChange).toHaveBeenCalledExactlyOnceWith(0.51);
	});
});
