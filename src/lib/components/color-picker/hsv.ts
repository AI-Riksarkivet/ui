import { hexToRgb } from '../../appearance/color.js';

/** A colour as the picker's area and hue track name it: the hue in degrees (0 to 360), the saturation and the
 *  brightness in percent. Kept as they are, not rounded, so moving one of them leaves the others where they were. */
export type Hsv = { h: number; s: number; v: number };

/** `#rrggbb` as its hue, saturation and brightness; null for anything else. A grey has no hue, and is answered with 0. */
export function hexToHsv(hex: string): Hsv | null {
	const rgb = hexToRgb(hex);
	if (!rgb) return null;
	const [r, g, b] = rgb;
	const most = Math.max(r, g, b);
	const reach = most - Math.min(r, g, b);
	let h = 0;
	if (reach > 0) {
		if (most === r) h = ((g - b) / reach + 6) % 6;
		else if (most === g) h = (b - r) / reach + 2;
		else h = (r - g) / reach + 4;
	}
	return { h: h * 60, s: most === 0 ? 0 : (reach / most) * 100, v: (most / 255) * 100 };
}

/** The colour as `#rrggbb`. */
export function hsvToHex({ h, s, v }: Hsv): string {
	const channel = (n: number): string => {
		const k = (n + h / 60) % 6;
		const share = (v / 100) * (1 - (s / 100) * Math.max(0, Math.min(k, 4 - k, 1)));
		return Math.round(share * 255)
			.toString(16)
			.padStart(2, '0');
	};
	return `#${channel(5)}${channel(3)}${channel(1)}`;
}

/** What a person wrote as a colour, as `#rrggbb` in small letters: three digits or six, with or without the `#`; null
 *  when it is none. */
export function parseHex(text: string): string | null {
	const digits = text.trim().replace(/^#/, '').toLowerCase();
	if (/^[0-9a-f]{6}$/.test(digits)) return `#${digits}`;
	return /^[0-9a-f]{3}$/.test(digits) ? `#${[...digits].map((d) => d + d).join('')}` : null;
}
