// @vitest-environment happy-dom
import { flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import { contrastRgb, hexToRgb } from '../src/lib/appearance/color.js';
import { ClassMark, inkOn } from '../src/lib/components/class-mark/index.js';

let mounted: ReturnType<typeof mount> | null = null;
afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
});

function render(props: Record<string, unknown>) {
	if (mounted) unmount(mounted);
	mounted = mount(ClassMark, { target: document.body, props });
	flushSync();
	return document.querySelector<HTMLSpanElement>('[data-slot="class-mark"]')!;
}

const contrastOf = (ink: string, colour: string) => contrastRgb(hexToRgb(ink)!, hexToRgb(colour)!);
const hex = (r: number, g: number, b: number) =>
	`#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;

describe('the ink on a class colour', () => {
	it('reads at AA on every colour of a dense sweep of sRGB', () => {
		let least = Infinity;
		for (let r = 0; r <= 255; r += 15)
			for (let g = 0; g <= 255; g += 15)
				for (let b = 0; b <= 255; b += 15) {
					const colour = hex(r, g, b);
					least = Math.min(least, contrastOf(inkOn(colour), colour));
				}
		expect(least).toBeGreaterThanOrEqual(4.5);
	});

	it('is whichever of black and white reads better', () => {
		for (const colour of ['#ffe119', '#46f0f0', '#ffffff', '#808080']) {
			expect(inkOn(colour)).toBe('#000000');
			expect(contrastOf('#000000', colour)).toBeGreaterThan(contrastOf('#ffffff', colour));
		}
		for (const colour of ['#000075', '#911eb4', '#000', '#800000']) {
			expect(inkOn(colour)).toBe('#ffffff');
			expect(contrastOf('#ffffff', colour)).toBeGreaterThan(contrastOf('#000000', colour));
		}
	});

	it('refuses a colour that is not #rgb or #rrggbb', () => {
		for (const colour of ['red', 'rgb(0 0 0)', '#12345', '#gggggg', '']) {
			expect(() => inkOn(colour)).toThrow(TypeError);
		}
	});
});

describe('a class mark', () => {
	it('is decoration in the class colour unless it is named', () => {
		const mark = render({ colour: '#4363d8' });
		expect(mark.getAttribute('aria-hidden')).toBe('true');
		expect(mark.hasAttribute('role')).toBe(false);
		expect(mark.style.backgroundColor).not.toBe('');
		expect(mark.textContent?.trim()).toBe('');
	});

	it('is an image of its label when it stands alone', () => {
		const mark = render({ colour: '#4363d8', number: 2, label: 'Seal, track 2' });
		expect(mark.getAttribute('role')).toBe('img');
		expect(mark.getAttribute('aria-label')).toBe('Seal, track 2');
		expect(mark.hasAttribute('aria-hidden')).toBe(false);
	});

	it('carries its number in the ink that reads on its colour', () => {
		const light = render({ colour: '#ffe119', number: 7 });
		expect(light.textContent?.trim()).toBe('7');
		expect(light.style.color).toMatch(/^(#000000|rgb\(0, 0, 0\)|black)$/);
		const dark = render({ colour: '#000075', number: 12 });
		expect(dark.textContent?.trim()).toBe('12');
		expect(dark.style.color).toMatch(/^(#ffffff|rgb\(255, 255, 255\)|white)$/);
	});

	it('is the empty mark of no class when it has no colour', () => {
		const mark = render({});
		expect(mark.hasAttribute('data-empty')).toBe(true);
		expect(mark.style.backgroundColor).toBe('');
		expect(mark.style.color).toBe('');
		expect(render({ colour: '#4363d8' }).hasAttribute('data-empty')).toBe(false);
	});
});
