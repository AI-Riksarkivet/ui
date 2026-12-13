<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { File, Folder, FolderOpen } from '@lucide/svelte';
	import { FileTree, type FileTreeNode } from './index.js';

	const { Story } = defineMeta({ title: 'Components/File tree', tags: ['autodocs'] });

	const FILES: FileTreeNode[] = [
		{
			name: 'src',
			children: [
				{ name: 'lib', children: [{ name: 'index.ts' }, { name: 'utils.ts' }] },
				{ name: 'routes', children: [{ name: 'page.svelte' }] },
				{ name: 'empty', children: [] },
			],
		},
		{ name: 'package.json' },
		{ name: 'README.md' },
	];

	// Two folders of one name under different parents: each keyed by its own id.
	const LINKED: FileTreeNode[] = [
		{
			id: 'north',
			name: 'north',
			href: '#north',
			children: [
				{ id: 'north/archive', name: 'archive', href: '#north-archive', children: [] },
				{ id: 'north/report', name: 'report', href: '#north-report' },
			],
		},
		{
			id: 'south',
			name: 'south',
			href: '#south',
			children: [{ id: 'south/archive', name: 'archive', href: '#south-archive', children: [] }],
		},
	];

	const PENDING: FileTreeNode[] = [
		{ id: 'loaded', name: 'loaded', children: [{ name: 'one' }] },
		{ id: 'loading', name: 'loading', folder: true },
		{ id: 'failed', name: 'failed', children: [], message: 'Its children could not be listed.' },
	];
</script>

<script lang="ts">
	// The lazy story's own state: a folder's children arrive a moment after it first opens.
	const LAZY_ROOTS = ['alpha', 'beta', 'gamma'];
	let loaded = $state<Record<string, string[]>>({});

	function lazyTree(): FileTreeNode[] {
		const build = (id: string, name: string, depth: number): FileTreeNode => {
			const kids = loaded[id];
			return {
				id,
				name,
				folder: depth < 2,
				...(depth < 2 && kids
					? { children: kids.map((k) => build(`${id}/${k}`, k, depth + 1)) }
					: {}),
			};
		};
		return LAZY_ROOTS.map((r) => build(r, r, 0));
	}

	function opened(next: Record<string, boolean>): void {
		for (const [id, open] of Object.entries(next)) {
			if (!open || loaded[id] !== undefined) continue;
			setTimeout(() => (loaded = { ...loaded, [id]: ['one', 'two'] }), 800);
		}
	}

	let lazySelected = $state<string | null>(null);
	const lazy = $derived(lazyTree());
</script>

{#snippet kindIcon(_node: FileTreeNode, state: { folder: boolean; expanded: boolean })}
	{#if state.folder && state.expanded}<FolderOpen />{:else if state.folder}<Folder />{:else}<File />{/if}
{/snippet}

<Story name="Default">
	<FileTree tree={FILES} label="Project files" class="w-64" defaultSelected="src/lib/index.ts" />
</Story>

<Story name="Small">
	<FileTree tree={FILES} label="Project files" size="sm" class="w-56" />
</Story>

<Story name="Without guides">
	<FileTree tree={FILES} label="Project files" showGuides={false} class="w-64" />
</Story>

<Story name="Collapsed">
	<FileTree tree={FILES} label="Project files" defaultExpanded={false} class="w-64" />
</Story>

<Story name="Icons">
	<FileTree tree={FILES} label="Project files" icon={kindIcon} class="w-64" />
</Story>

<!-- Each row a link: a click or Enter follows it; the chevron opens and closes without following. The selected row is
     the page on screen (`aria-current="page"`), and ids keep the two `archive` folders apart. -->
<Story name="Links">
	<FileTree tree={LINKED} label="Places" selected="south/archive" icon={kindIcon} class="w-64" />
</Story>

<!-- A folder still loading, one loaded, and one whose listing failed, with the line it shows. -->
<Story name="Loading and messages">
	<FileTree tree={PENDING} label="Folders" icon={kindIcon} class="w-64" />
</Story>

<!-- Folders whose children are loaded when they first open: `folder: true` with no children, filled from
     `onExpandedIdsChange`. -->
<Story name="Lazy">
	<FileTree
		tree={lazy}
		label="Lazy folders"
		defaultExpanded={false}
		onExpandedIdsChange={opened}
		selected={lazySelected}
		onSelectedChange={(id) => (lazySelected = id)}
		icon={kindIcon}
		class="w-64"
	/>
</Story>
