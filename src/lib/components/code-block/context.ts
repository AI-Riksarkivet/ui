import { createContext } from 'svelte';
import { codeBlockVariants } from './variants.js';

type CodeBlockContext = { readonly styles: ReturnType<typeof codeBlockVariants> };

const [get, set] = createContext<CodeBlockContext>();
const fallback: CodeBlockContext = { styles: codeBlockVariants() };

export const setCodeBlock = set;

/** The root's styles; a part outside a root takes the defaults. Read `.styles` in a `$derived`. */
export function codeBlockContext(): CodeBlockContext {
	try {
		return get();
	} catch {
		return fallback;
	}
}
