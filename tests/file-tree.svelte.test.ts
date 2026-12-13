// @vitest-environment happy-dom
import { flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, test, vi } from 'vitest';
import FileTree from '../src/lib/components/file-tree/file-tree.svelte';
import { flatten, type FileTreeNode } from '../src/lib/components/file-tree/tree.js';

let mounted: ReturnType<typeof mount> | null = null;
afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
});

type Props = {
	tree: FileTreeNode[];
	expandedIds?: Record<string, boolean>;
	selected?: string | null;
	defaultExpanded?: boolean;
};

function render(initial: Props) {
	const state = $state(initial);
	const onExpandedIdsChange = vi.fn((next: Record<string, boolean>) => {
		if (state.expandedIds !== undefined) state.expandedIds = next;
	});
	const onSelectedChange = vi.fn();
	mounted = mount(FileTree, {
		target: document.body,
		props: {
			label: 'Places',
			get tree() {
				return state.tree;
			},
			get expandedIds() {
				return state.expandedIds;
			},
			get selected() {
				return state.selected;
			},
			get defaultExpanded() {
				return state.defaultExpanded ?? true;
			},
			onExpandedIdsChange,
			onSelectedChange,
		},
	});
	flushSync();
	const row = (id: string) =>
		document.querySelector<HTMLElement>(
			`[data-slot="file-tree-item"][data-row="${CSS.escape(id)}"]`,
		)!;
	const key = (id: string, k: string) => {
		row(id).dispatchEvent(
			new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }),
		);
		flushSync();
	};
	return { state, row, key, onExpandedIdsChange, onSelectedChange };
}

describe('the rows a tree walks', () => {
	test('a node without an id is keyed by its path of names, one with an id by its id, and each knows its parent', () => {
		const rows = flatten(
			[
				{ name: 'a', children: [{ name: 'b' }] },
				{ id: 'x', name: 'shared', children: [{ id: 'x.1', name: 'leaf' }] },
				{ id: 'y', name: 'shared', folder: true },
			],
			{},
			true,
		);
		expect(rows.map((r) => [r.id, r.parent, r.depth, r.isFolder])).toEqual([
			['a', null, 0, true],
			['a/b', 'a', 1, false],
			['x', null, 0, true],
			['x.1', 'x', 1, false],
			['y', null, 0, true],
		]);
	});

	test('a closed folder hides its rows, and a folder not yet loaded opens with none', () => {
		const tree: FileTreeNode[] = [
			{ id: 'x', name: 'x', children: [{ id: 'x.1', name: 'leaf' }] },
			{ id: 'y', name: 'y', folder: true },
		];
		expect(flatten(tree, { x: false, y: true }, true).map((r) => [r.id, r.expanded])).toEqual([
			['x', false],
			['y', true],
		]);
	});
});

describe('a file tree', () => {
	const NAV: FileTreeNode[] = [
		{
			id: 'n',
			name: 'north',
			href: '#north',
			children: [{ id: 'n.a', name: 'archive', href: '#n-archive', folder: true }],
		},
		{
			id: 's',
			name: 'south',
			href: '#south',
			children: [{ id: 's.a', name: 'archive', href: '#s-archive' }],
		},
	];

	test('Left goes to the row’s own parent when ids are not paths, and Right opens a folder', () => {
		const { row, key, onExpandedIdsChange } = render({
			tree: NAV,
			expandedIds: { n: true, s: true },
			defaultExpanded: false,
		});
		row('s.a').focus();
		key('s.a', 'ArrowLeft');
		expect(document.activeElement).toBe(row('s'));
		key('n.a', 'ArrowRight');
		expect(onExpandedIdsChange).toHaveBeenLastCalledWith({ n: true, s: true, 'n.a': true });
	});

	test('a folder opened before its children come shows the loading line until they do', () => {
		const { state, row } = render({ tree: NAV, expandedIds: { n: true, 'n.a': true } });
		const group = () => document.getElementById(row('n.a').getAttribute('aria-owns')!)!;
		expect(row('n.a').getAttribute('aria-busy')).toBe('true');
		expect(group().querySelector('[data-slot="file-tree-loading"]')?.textContent?.trim()).toBe(
			'Loading…',
		);
		state.tree = [
			{
				...NAV[0]!,
				children: [
					{
						id: 'n.a',
						name: 'archive',
						href: '#n-archive',
						children: [{ id: 'n.a.t', name: 't' }],
					},
				],
			},
			NAV[1]!,
		];
		flushSync();
		expect(row('n.a').getAttribute('aria-busy')).toBeNull();
		expect(group().querySelector('[data-slot="file-tree-loading"]')).toBeNull();
		expect(row('n.a.t')).not.toBeNull();
	});

	test('a row with an href is a link; a click selects it and opens its folder without closing an open one', () => {
		const { row, onExpandedIdsChange, onSelectedChange } = render({
			tree: NAV,
			expandedIds: { n: false, s: true },
		});
		expect(row('n').tagName).toBe('A');
		expect(row('n').getAttribute('href')).toBe('#north');
		row('n').click();
		flushSync();
		expect(onSelectedChange).toHaveBeenLastCalledWith('n');
		expect(onExpandedIdsChange).toHaveBeenLastCalledWith({ n: true, s: true });
		onExpandedIdsChange.mockClear();
		row('s').click();
		flushSync();
		expect(onSelectedChange).toHaveBeenLastCalledWith('s');
		expect(onExpandedIdsChange).not.toHaveBeenCalled();
	});

	test('a modified click leaves the tree alone, and the chevron opens and closes without selecting', () => {
		const { row, onExpandedIdsChange, onSelectedChange } = render({
			tree: NAV,
			expandedIds: { s: true },
		});
		row('n').dispatchEvent(
			new MouseEvent('click', { bubbles: true, cancelable: true, metaKey: true }),
		);
		flushSync();
		expect(onSelectedChange).not.toHaveBeenCalled();
		expect(onExpandedIdsChange).not.toHaveBeenCalled();
		const chevron = row('s').querySelector('[data-slot="file-tree-toggle"]')!;
		const click = new MouseEvent('click', { bubbles: true, cancelable: true });
		chevron.dispatchEvent(click);
		flushSync();
		expect(click.defaultPrevented).toBe(true);
		expect(onSelectedChange).not.toHaveBeenCalled();
		expect(onExpandedIdsChange).toHaveBeenLastCalledWith({ s: false });
	});

	test('the selected row is the tab stop and, as a link, the current page', () => {
		const { row } = render({ tree: NAV, expandedIds: { s: true }, selected: 's.a' });
		expect(row('s.a').getAttribute('tabindex')).toBe('0');
		expect(row('n').getAttribute('tabindex')).toBe('-1');
		expect(row('s.a').getAttribute('aria-current')).toBe('page');
		expect(row('s.a').getAttribute('aria-selected')).toBe('true');
	});

	test('a row without a link toggles its folder and selects on Enter, as Baby UI’s does', () => {
		const { row, key, onExpandedIdsChange, onSelectedChange } = render({
			tree: [{ name: 'src', children: [{ name: 'a.ts' }] }],
			expandedIds: {},
		});
		expect(row('src').tagName).toBe('DIV');
		key('src', 'Enter');
		expect(onExpandedIdsChange).toHaveBeenLastCalledWith({ src: false });
		expect(onSelectedChange).toHaveBeenLastCalledWith('src');
	});
	test('Right on an open folder with no child row stays on it', () => {
		const { row, key } = render({
			tree: [
				{ id: 'a', name: 'a', folder: true },
				{ id: 'b', name: 'b' },
			],
			expandedIds: { a: true },
		});
		row('a').focus();
		key('a', 'ArrowRight');
		expect(document.activeElement).toBe(row('a'));
	});

	test('once the keyboard leaves the tree, the tab stop is the selected row again', () => {
		const { state, row } = render({ tree: NAV, expandedIds: { s: true }, selected: 's.a' });
		row('n').focus();
		flushSync();
		expect(row('n').getAttribute('tabindex')).toBe('0');
		row('n').dispatchEvent(
			new FocusEvent('focusout', { bubbles: true, relatedTarget: document.body }),
		);
		row('n').blur();
		state.selected = 's';
		flushSync();
		expect(row('s').getAttribute('tabindex')).toBe('0');
		expect(row('n').getAttribute('tabindex')).toBe('-1');
	});
});
