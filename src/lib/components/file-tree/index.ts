import FileTree from './file-tree.svelte';

export { FileTree, FileTree as Root };
export { type FileTreeNode, type FlatRow, flatten, isFolder, isPending, nodeId } from './tree.js';
export { fileTree, type FileTreeSize, ROW_INSET } from './variants.js';
