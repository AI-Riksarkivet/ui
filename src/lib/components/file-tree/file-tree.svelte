<script lang="ts" generics="T">
	// Adapted from Baby UI's `file-tree` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in
	// this package): the ARIA tree with one roving tab stop, its keys (arrows, Home, End, Enter, Space), the guides, and
	// folders that stay mounted and collapse by their grid row (0fr to 1fr), so the height animates. Changed here:
	//   · a node keys by its own `id` where it has one, so two folders of one name under different parents stay apart,
	//     and Left goes to the row's real parent;
	//   · a node with an `href` is an anchor taking the treeitem role (the WAI-ARIA navigation treeview): a click or
	//     Enter follows the link, so a client-side router reads it as any link, and opens a folder without closing one;
	//     a modified click (a new tab) leaves the tree alone; the chevron opens and closes without following;
	//   · a `folder` with no `children` yet is opened all the same, and shows the loading line until its children come,
	//     which the caller loads when `onExpandedIdsChange` names it open;
	//   · an `icon` snippet before each name, a `message` line under a folder, and the tree's own accessible `label`;
	//   · a folder owns its group (`aria-owns`), and each row says its place among its siblings.
	import type { Snippet } from 'svelte';
	import { cn } from '../../utils/cn.js';
	import { type FileTreeNode, flatten, groupDomId, isFolder, isPending, nodeId } from './tree.js';
	import { type FileTreeSize, fileTree, ROW_INSET } from './variants.js';

	type Props = {
		tree: FileTreeNode<T>[];
		/** The tree's accessible name. */
		label?: string;
		/** Controlled: which folder ids are open. Omit to let the component own it. */
		expandedIds?: Record<string, boolean>;
		defaultExpandedIds?: Record<string, boolean>;
		/** Every open and close, with the whole map: a folder that opens without children is the caller's cue to load them. */
		onExpandedIdsChange?: (expandedIds: Record<string, boolean>) => void;
		/** Whether a folder absent from the map starts open. */
		defaultExpanded?: boolean;
		/** Controlled: the selected row's id, such as the node of the page on screen. Omit to let the component own it. */
		selected?: string | null;
		defaultSelected?: string | null;
		onSelectedChange?: (id: string) => void;
		/** Drawn before each name, decoration only: the node and whether it is an open folder. */
		icon?: Snippet<[FileTreeNode<T>, { folder: boolean; expanded: boolean }]>;
		/** The line an open folder shows while its children are being loaded. */
		loadingLabel?: string;
		class?: string;
		indent?: number;
		showGuides?: boolean;
		size?: FileTreeSize;
	};

	let {
		tree,
		label = 'Files',
		expandedIds: expandedIdsProp,
		defaultExpandedIds = {},
		onExpandedIdsChange,
		defaultExpanded = true,
		selected: selectedProp,
		defaultSelected = null,
		onSelectedChange,
		icon,
		loadingLabel = 'Loading…',
		class: classProp,
		indent = 14,
		showGuides = true,
		size = 'default',
	}: Props = $props();

	const uid = $props.id();
	// `defaultExpandedIds` and `defaultSelected` seed the component's own state once, as their names promise.
	// svelte-ignore state_referenced_locally
	let internalExpandedIds = $state(defaultExpandedIds);
	const expandedIds = $derived(expandedIdsProp ?? internalExpandedIds);
	// svelte-ignore state_referenced_locally
	let internalSelected = $state(defaultSelected);
	const selected = $derived(selectedProp === undefined ? internalSelected : selectedProp);
	let focused = $state<string | null>(null);
	let root = $state<HTMLDivElement>();

	// Visible rows only, for the keys' arithmetic. Rendering is recursive below and keeps every row mounted, so a
	// folder can animate its collapse. The tab stop is the focused row while the keyboard is in the tree, else the
	// selected one, else the first.
	const rows = $derived(flatten(tree, expandedIds, defaultExpanded));
	const activeId = $derived(
		[focused, selected].find((id) => id !== null && rows.some((r) => r.id === id)) ??
			rows[0]?.id ??
			null,
	);

	function setExpanded(id: string, next: boolean): void {
		const nextIds = { ...expandedIds, [id]: next };
		if (expandedIdsProp === undefined) internalExpandedIds = nextIds;
		onExpandedIdsChange?.(nextIds);
	}

	function setSelected(id: string): void {
		if (selectedProp === undefined) internalSelected = id;
		onSelectedChange?.(id);
	}

	function rowElement(id: string): HTMLElement | null | undefined {
		return root?.querySelector<HTMLElement>(`[data-row="${CSS.escape(id)}"]`);
	}

	function focusRow(id: string): void {
		focused = id;
		rowElement(id)?.focus();
	}

	function move(from: string, delta: number): void {
		const index = rows.findIndex((r) => r.id === from);
		const next = index === -1 ? undefined : rows[index + delta];
		if (next) focusRow(next.id);
	}

	/** A row activated without a link: selected, and a folder opened or closed. */
	function activate(id: string, folder: boolean, expanded: boolean): void {
		if (folder) setExpanded(id, !expanded);
		setSelected(id);
	}

	function onclick(event: MouseEvent, id: string, node: FileTreeNode<T>, expanded: boolean): void {
		const folder = isFolder(node);
		if (node.href === undefined) {
			activate(id, folder, expanded);
			return;
		}
		// A modified or middle click opens the link elsewhere: this page's tree is not where it lands.
		if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
			return;
		if (folder && !expanded) setExpanded(id, true);
		setSelected(id);
	}

	function ontoggle(event: MouseEvent, id: string, expanded: boolean): void {
		event.preventDefault();
		event.stopPropagation();
		setExpanded(id, !expanded);
	}

	function onkeydown(event: KeyboardEvent, id: string): void {
		const row = rows.find((r) => r.id === id);
		if (!row) return;
		switch (event.key) {
			case 'ArrowDown':
				event.preventDefault();
				move(id, 1);
				break;
			case 'ArrowUp':
				event.preventDefault();
				move(id, -1);
				break;
			case 'ArrowRight':
				event.preventDefault();
				if (row.isFolder && !row.expanded) setExpanded(id, true);
				else if (row.isFolder) {
					// An open folder's first child, if a row of it shows; a folder still loading, or empty, keeps focus.
					const next = rows[rows.findIndex((r) => r.id === id) + 1];
					if (next?.parent === id) focusRow(next.id);
				}
				break;
			case 'ArrowLeft':
				event.preventDefault();
				if (row.isFolder && row.expanded) setExpanded(id, false);
				else if (row.parent !== null) focusRow(row.parent);
				break;
			case 'Home':
				event.preventDefault();
				if (rows[0]) focusRow(rows[0].id);
				break;
			case 'End': {
				event.preventDefault();
				const last = rows.at(-1);
				if (last) focusRow(last.id);
				break;
			}
			case 'Enter':
				// A link's own Enter is its click, which `onclick` reads.
				if (row.node.href !== undefined) break;
				event.preventDefault();
				activate(id, row.isFolder, row.expanded);
				break;
			case ' ':
				event.preventDefault();
				if (row.node.href !== undefined) rowElement(id)?.click();
				else activate(id, row.isFolder, row.expanded);
				break;
		}
	}
</script>

{#snippet treeRow(
	node: FileTreeNode<T>,
	parent: string | null,
	depth: number,
	position: number,
	siblings: number,
)}
	{@const id = nodeId(node, parent)}
	{@const folder = isFolder(node)}
	{@const expanded = folder ? (expandedIds[id] ?? defaultExpanded) : false}
	{@const pending = isPending(node, expanded)}
	{@const styles = fileTree({ size, selected: selected === id, guide: showGuides && depth > 0 })}
	{@const group = groupDomId(uid, id)}
	<svelte:element
		this={node.href === undefined ? 'div' : 'a'}
		href={node.href}
		data-slot="file-tree-item"
		data-kind={folder ? 'folder' : 'file'}
		role="treeitem"
		aria-level={depth + 1}
		aria-posinset={position}
		aria-setsize={siblings}
		aria-selected={selected === id}
		aria-current={node.href !== undefined && selected === id ? 'page' : undefined}
		aria-expanded={folder ? expanded : undefined}
		aria-owns={folder ? group : undefined}
		aria-busy={pending ? true : undefined}
		data-row={id}
		tabindex={activeId === id ? 0 : -1}
		title={node.name}
		onkeydown={(e: KeyboardEvent) => onkeydown(e, id)}
		onclick={(e: MouseEvent) => onclick(e, id, node, expanded)}
		onfocus={() => (focused = id)}
		style:padding-left="{depth * indent + ROW_INSET[size]}px"
		class={styles.row()}
	>
		{#if folder}
			<!-- The chevron is a pointer's shortcut to open or close without following the row's link; the keyboard's is
			     Right and Left on the row, so it is no control of its own and takes no focus. -->
			<svg
				data-slot="file-tree-toggle"
				viewBox="0 0 16 16"
				fill="none"
				aria-hidden="true"
				class={styles.chevron()}
				style:transform={expanded ? 'rotate(90deg)' : 'none'}
				onclick={(e) => ontoggle(e, id, expanded)}
			>
				<path
					d="m6 4 4 4-4 4"
					stroke="currentColor"
					stroke-width="1.4"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
			</svg>
		{:else}
			<span class={styles.spacer()}></span>
		{/if}
		{#if icon}
			<span data-slot="file-tree-icon" aria-hidden="true" class={styles.icon()}>
				{@render icon(node, { folder, expanded })}
			</span>
		{/if}
		<span class={styles.name()}>{node.name}</span>
	</svelte:element>
	{#if folder}
		{@const notePad = `${(depth + 1) * indent + ROW_INSET[size]}px`}
		{@const noteStyles = fileTree({ size, guide: showGuides })}
		<div
			id={group}
			data-slot="file-tree-group"
			role="group"
			inert={!expanded}
			aria-busy={pending ? true : undefined}
			data-open={expanded ? '' : undefined}
			class={styles.group()}
		>
			<div class={styles.groupInner()}>
				{#if pending}
					<div data-slot="file-tree-loading" class={noteStyles.note()} style:padding-left={notePad}>
						{loadingLabel}
					</div>
				{/if}
				{#each node.children ?? [] as child, index (nodeId(child, id))}
					{@render treeRow(child, id, depth + 1, index + 1, node.children?.length ?? 0)}
				{/each}
				{#if node.message}
					<div data-slot="file-tree-message" class={noteStyles.note()} style:padding-left={notePad}>
						{node.message}
					</div>
				{/if}
			</div>
		</div>
	{/if}
{/snippet}

<div
	data-slot="file-tree"
	bind:this={root}
	onfocusout={(event: FocusEvent) => {
		// Focus leaving the tree hands the tab stop back to the selected row.
		if (!(event.relatedTarget instanceof Node && root?.contains(event.relatedTarget)))
			focused = null;
	}}
	role="tree"
	aria-label={label}
	class={cn(fileTree({ size }).root(), classProp)}
>
	{#each tree as node, index (nodeId(node, null))}
		{@render treeRow(node, null, 0, index + 1, tree.length)}
	{/each}
</div>

<style>
	/* A row eases in as it mounts: a folder's children arriving read as arriving, not as a jump. */
	[data-slot='file-tree-item'] {
		animation: file-tree-row-in var(--duration-base) var(--ease-ui-out);
	}

	@media (prefers-reduced-motion: reduce) {
		[data-slot='file-tree-item'] {
			animation: none;
		}
	}

	@keyframes file-tree-row-in {
		from {
			opacity: 0;
			transform: translateY(-2px);
		}
	}
</style>
