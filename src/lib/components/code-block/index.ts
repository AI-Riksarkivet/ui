import Root from './code-block.svelte';
import Header from './code-block-header.svelte';
import Title from './code-block-title.svelte';
import Actions from './code-block-actions.svelte';
import Content from './code-block-content.svelte';
import Line from './code-block-line.svelte';
import Footer from './code-block-footer.svelte';
import CopyButton from './code-block-copy-button.svelte';

export {
	Root,
	Header,
	Title,
	Actions,
	Content,
	Line,
	Footer,
	CopyButton,
	Root as CodeBlock,
	Header as CodeBlockHeader,
	Title as CodeBlockTitle,
	Actions as CodeBlockActions,
	Content as CodeBlockContent,
	Line as CodeBlockLine,
	Footer as CodeBlockFooter,
	CopyButton as CodeBlockCopyButton,
};
export { codeLines } from './lines.js';
export {
	codeBlockVariants,
	codeBlockLineVariants,
	type CodeBlockVariant,
	type CodeBlockSize,
	type CodeBlockLineVariant,
} from './variants.js';
