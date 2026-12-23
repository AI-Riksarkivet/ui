/**
 * Whether a click is meant for the element whose handler reads it, such as a table's row that opens: one that ends the
 * selecting of a text in it, or that carries a modifier key (a longer selection, another tab), is the browser's.
 */
export function isPlainClick(event: MouseEvent): boolean {
	if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return false;
	const element = event.currentTarget as Element;
	const selection = element.ownerDocument.getSelection();
	if (!selection || selection.isCollapsed) return true;
	return !element.contains(selection.anchorNode) && !element.contains(selection.focusNode);
}
