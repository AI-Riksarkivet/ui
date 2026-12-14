import Root from './diff-table.svelte';
import Header from './diff-table-header.svelte';
import Title from './diff-table-title.svelte';
import Counts from './diff-table-counts.svelte';
import Content from './diff-table-content.svelte';
import Row from './diff-table-row.svelte';
import Footer from './diff-table-footer.svelte';
import Hint from './diff-table-hint.svelte';
import Apply from './diff-table-apply.svelte';

export {
	Root,
	Header,
	Title,
	Counts,
	Content,
	Row,
	Footer,
	Hint,
	Apply,
	Root as DiffTable,
	Header as DiffTableHeader,
	Title as DiffTableTitle,
	Counts as DiffTableCounts,
	Content as DiffTableContent,
	Row as DiffTableRow,
	Footer as DiffTableFooter,
	Hint as DiffTableHint,
	Apply as DiffTableApply,
};
export {
	DIFF_SIGN,
	diffPlural,
	diffSummary,
	isDiffRowIncluded,
	seedDiffIncluded,
	type DiffRow,
	type DiffRowChange,
} from './diff.js';
export type { DiffTableColumns } from './context.js';
export { diffTableVariants, diffRowVariants } from './variants.js';
