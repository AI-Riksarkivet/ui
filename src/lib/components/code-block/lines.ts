/** Splits code into lines, without the empty last one a final newline would add. */
export function codeLines(code: string): string[] {
	return code.replace(/\n$/, '').split('\n');
}
