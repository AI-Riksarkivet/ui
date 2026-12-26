/** The most characters of a name's end that are kept, from the start of a word, and how many are kept of one longer. */
const MOST = 9;
const OF_A_WORD = 6;

/** A name in two parts, which together are the name: what gives way where it does not fit, and the end that stays. */
export function parted(text: string): [head: string, end: string] {
	if (text.length <= MOST) return ['', text];
	const space = text.slice(-MOST).search(/\s/);
	const end =
		space === -1
			? Array.from(new Intl.Segmenter().segment(text), ({ segment }) => segment)
					.slice(-OF_A_WORD)
					.join('')
			: text.slice(space - MOST);
	return [text.slice(0, text.length - end.length), end];
}

/** The room `text` needs on a line, in digits of its font (`ch`), judged by its letters and never measured: too much
 *  costs the name's start a letter, too little would cut its end. */
export const room = (text: string): number =>
	Array.from(text).reduce(
		(sum, letter) => sum + (/\s/.test(letter) ? 0.5 : /[\p{Lu}mw@%]/u.test(letter) ? 1.5 : 1),
		0,
	);
