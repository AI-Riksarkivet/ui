import { contrastRgb, hexToRgb, type Rgb } from '../../appearance/color.js';

const BLACK: Rgb = [0, 0, 0];
const WHITE: Rgb = [255, 255, 255];

/**
 * The text colour that reads on a runtime colour: black or white, whichever has the higher WCAG 2.2 contrast with it.
 * The better of the two is never under √21 ≈ 4.58:1 (the luminance where both tie), so the text always clears AA's
 * 4.5:1, whatever colour the caller gives. A colour only the caller knows is the one place a hex is drawn, so its ink
 * is computed rather than taken from a token. Throws a `TypeError` for anything but `#rgb` or `#rrggbb`.
 */
export function inkOn(colour: string): '#000000' | '#ffffff' {
	const rgb = hexToRgb(colour);
	if (!rgb)
		throw new TypeError(`a class mark's colour is #rgb or #rrggbb, not ${JSON.stringify(colour)}`);
	return contrastRgb(rgb, BLACK) >= contrastRgb(rgb, WHITE) ? '#000000' : '#ffffff';
}
