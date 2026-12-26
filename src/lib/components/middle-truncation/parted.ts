/** The most characters of a name's end that are kept, from the start of a word, and how many are kept of one longer. */
const MOST = 9;
const OF_A_WORD = 6;
/** A date that ends a name is kept whole: its year is what tells it apart as often as its day. */
const DATE = /\d{4}-\d{2}-\d{2}$/;

/** A name in two parts, which together are the name: what gives way where it does not fit, and the end that stays. */
export function parted(text: string): [head: string, end: string] {
	if (text.length <= MOST) return ['', text];
	const space = text.slice(-MOST).search(/\s/);
	const end =
		DATE.exec(text)?.[0] ??
		(space === -1
			? Array.from(new Intl.Segmenter().segment(text), ({ segment }) => segment)
					.slice(-OF_A_WORD)
					.join('')
			: text.slice(space - MOST));
	return [text.slice(0, text.length - end.length), end];
}
