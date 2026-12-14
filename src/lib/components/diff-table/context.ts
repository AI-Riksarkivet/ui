import { createContext } from 'svelte';
import type { DiffRow, diffSummary } from './diff.js';

export type DiffTableColumns = { change: string; field: string; category: string; detail: string };

export type DiffTableContext = {
	readonly rows: readonly DiffRow[];
	readonly included: Record<string, boolean>;
	readonly selectable: boolean;
	readonly accepted: boolean;
	readonly summary: ReturnType<typeof diffSummary>;
	readonly columns: DiffTableColumns;
	setRow: (row: DiffRow, next: boolean) => void;
	apply: () => void;
};

const [get, set] = createContext<DiffTableContext>();

export function getDiffTable(part: string): DiffTableContext {
	try {
		return get();
	} catch {
		throw new Error(`${part} must be inside DiffTable.Root`);
	}
}
export const setDiffTable = set;
