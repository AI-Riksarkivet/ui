// Adapted from Baby UI's `file-tree` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in this
// package): the node shape and the flattening the arrow keys walk. Changed here: a node may carry its own `id`, an
// `href`, a `folder` mark for children not loaded yet, a `message`, and data of the caller's; each row knows its parent.

/** One node of the tree. A node with `children`, or marked `folder`, is a folder; any other node is a leaf. */
export type FileTreeNode<T = unknown> = {
	/** What keys the node: unique in the whole tree. Absent, the path of names from the root (`a/b/c`) is used. */
	id?: string;
	/** What the row shows. */
	name: string;
	/** A page the row is a link to: the row is then an anchor, and activating it follows the link. */
	href?: string;
	/** A folder's children; an empty array is an empty folder. */
	children?: FileTreeNode<T>[];
	/** A folder whose children are not loaded yet: open, it shows the loading line until `children` is given. */
	folder?: boolean;
	/** One line under a folder's children, such as why they could not be listed. */
	message?: string;
	/** Anything of the caller's, handed back to the icon snippet. */
	data?: T;
};

/** One visible row, in the order the rows are drawn and the arrow keys walk them. */
export type FlatRow<T = unknown> = {
	id: string;
	node: FileTreeNode<T>;
	depth: number;
	/** The id of the folder holding it, or null at the root. */
	parent: string | null;
	isFolder: boolean;
	expanded: boolean;
};

/** A node's id: its own, or its path of names from the root. */
export function nodeId(node: FileTreeNode<unknown>, parent: string | null): string {
	return node.id ?? (parent === null ? node.name : `${parent}/${node.name}`);
}

/** Whether a node is a folder: it has children, even none, or is marked as one whose children are still to come. */
export function isFolder(node: FileTreeNode<unknown>): boolean {
	return Array.isArray(node.children) || node.folder === true;
}

/** Whether an open folder is still waiting for its children. */
export function isPending(node: FileTreeNode<unknown>, expanded: boolean): boolean {
	return expanded && node.folder === true && node.children === undefined;
}

/** Visible rows in render order, which is also the order the arrow keys walk. */
export function flatten<T>(
	nodes: FileTreeNode<T>[],
	open: Record<string, boolean>,
	defaultExpanded: boolean,
	parent: string | null = null,
	depth = 0,
): FlatRow<T>[] {
	const rows: FlatRow<T>[] = [];
	for (const node of nodes) {
		const id = nodeId(node, parent);
		const folder = isFolder(node);
		const expanded = folder ? (open[id] ?? defaultExpanded) : false;
		rows.push({ id, node, depth, parent, isFolder: folder, expanded });
		if (expanded && node.children) {
			rows.push(...flatten(node.children, open, defaultExpanded, id, depth + 1));
		}
	}
	return rows;
}

/** A DOM id for a folder's group, from its node id: every character outside `[A-Za-z0-9_-]` spelled as its code. */
export function groupDomId(prefix: string, id: string): string {
	return `${prefix}-group-${id.replace(/[^A-Za-z0-9_-]/g, (c) => `.${c.codePointAt(0)?.toString(36)}`)}`;
}
