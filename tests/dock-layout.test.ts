import { describe, expect, it } from 'vitest';
import {
	validateConfig,
	type Id,
	type LayoutConfig,
	type NodeConfig,
	type SplitConfig,
} from 'horizon-layout';
import {
	bring,
	closePanel,
	closedPanels,
	dockBack,
	homeOf,
	maximizePanel,
	openPanel,
	popOut,
	readStoredLayout,
	revealPanel,
	shownPanels,
	type Arranged,
} from '../src/lib/components/dock/layout.js';

const PANELS = ['results', 'atlas', 'graph', 'tree', 'player', 'row', 'schema'] as const;
const registry: ReadonlyMap<Id, true> = new Map(PANELS.map((id) => [id, true] as const));

const docked = (layout: LayoutConfig): Arranged => ({ layout, home: null });

/** A row of one-tab-in-front columns, as a layout's root. */
const columns = (groups: Id[][], splitPoints: number[]): SplitConfig =>
	({
		direction: 'horizontal',
		views: groups.map((tabs) => ({ tabs, activeTabIndex: 0 })),
		splitPoints,
	}) as unknown as SplitConfig;

/** Three groups side by side, one of a panel alone; and a split in a split. */
const THREE_COLUMNS: LayoutConfig = {
	root: columns([['results'], ['player'], ['atlas', 'graph', 'tree']], [0.32, 0.7]),
};
const STACKED: LayoutConfig = {
	root: {
		direction: 'horizontal',
		views: [
			{ tabs: ['results'], activeTabIndex: 0 },
			{
				direction: 'vertical',
				views: [
					{ tabs: ['player', 'row'], activeTabIndex: 0 },
					{ tabs: ['atlas', 'graph', 'tree'], activeTabIndex: 0 },
				],
				splitPoints: [0.72],
			},
		],
		splitPoints: [0.4],
	},
};
/** Two groups of several tabs either side of a panel alone. */
const BESIDE: LayoutConfig = {
	root: columns([['results'], ['atlas', 'graph', 'tree'], ['player', 'row']], [0.32, 0.62]),
};

describe('bringing a panel in front', () => {
	it('fronts a tab behind another, restores a maximized other panel, and opens a closed one', () => {
		const base = THREE_COLUMNS;
		expect(shownPanels(revealPanel(base, 'graph'))).toEqual(['results', 'player', 'graph']);
		expect(revealPanel(base, 'results')).toBe(base);

		const maximized = maximizePanel(base, 'tree');
		expect(shownPanels(maximized)).toEqual(['tree']);
		expect(shownPanels(revealPanel(maximized, 'results'))).toEqual(['results', 'player', 'atlas']);

		const closed = closePanel(base, 'graph');
		expect(closedPanels(closed, PANELS)).toEqual(['graph', 'row', 'schema']);
		expect(shownPanels(revealPanel(closed, 'graph'))).toContain('graph');
	});

	it('opens a closed panel beside the one whose control asked for it, over a maximized one and beside panels popped out', () => {
		const at = popOut(docked(closePanel(BESIDE, 'graph')), 'player');
		const maximized = { ...at, layout: maximizePanel(at.layout, 'atlas') };
		const opened = bring(maximized, 'graph', 'results');
		expect(shownPanels(opened.layout)).toEqual(['graph', 'atlas', 'row', 'player']);
		const back = dockBack(opened, 'player');
		expect(shownPanels(back.layout)).toEqual(['graph', 'atlas', 'player']);
		expect(tabsOfGroup(back.layout, 'player')).toEqual(['player', 'row']);
	});
});

describe('closing and opening a panel', () => {
	it('closes a panel out of its split and opens it again beside the panel whose control was used', () => {
		const closed = closePanel(STACKED, 'player');
		expect(closed.root).toEqual({
			direction: 'horizontal',
			views: [
				{ tabs: ['results'], activeTabIndex: 0 },
				{
					direction: 'vertical',
					views: [
						{ tabs: ['row'], activeTabIndex: 0 },
						{ tabs: ['atlas', 'graph', 'tree'], activeTabIndex: 0 },
					],
					splitPoints: [0.72],
				},
			],
			splitPoints: [0.4],
		});
		const without = closePanel(closed, 'row');
		expect(without.root).toEqual(columns([['results'], ['atlas', 'graph', 'tree']], [0.4]));
		expect(closedPanels(without, PANELS)).toEqual(['player', 'row', 'schema']);

		const reopened = openPanel(without, 'player', 'results');
		expect(reopened.root).toMatchObject({
			views: [
				{ tabs: ['results', 'player'], activeTabIndex: 1 },
				{ tabs: ['atlas', 'graph', 'tree'] },
			],
		});
		expect(() => validateConfig(reopened, registry)).not.toThrow();
	});

	it('counts a popped-out panel as open, and closing it drops the window', () => {
		const out = popOut(docked(BESIDE), 'atlas').layout;
		expect(out.popouts).toEqual(['atlas']);
		expect(closedPanels(out, PANELS)).not.toContain('atlas');
		expect(closePanel(out, 'atlas').popouts).toBeUndefined();
	});
});

describe('a popped-out panel coming back', () => {
	it.each([
		['groups side by side, a tab between two others in front', revealPanel(BESIDE, 'graph')],
		['a split in a split', STACKED],
	] as const)(
		'any panels out, in any order, come back in any order to the arrangement they left, which is also what is stored meanwhile: %s',
		(_, before) => {
			const ids = PANELS.filter((id) => !closedPanels(before, PANELS).includes(id));
			for (const set of subsets(ids))
				for (const out of orders(set))
					for (const back of backs(out)) {
						const name = `out ${out.join(', ')}; back ${back.join(', ')}`;
						let state = docked(before);
						for (const id of out) state = popOut(state, id);
						for (const id of back) {
							// A reload now opens what is stored: every panel docked where it stood.
							const stored = JSON.parse(JSON.stringify(homeOf(state)));
							expect(
								readStoredLayout(stored, PANELS),
								`${name}: stored before ${id} is back`,
							).toEqual({
								status: 'ok',
								layout: before,
							});
							state = dockBack(state, id);
						}
						expect(state, name).toEqual(docked(before));
					}
		},
	);

	it('keeps a divider moved while two panels are out, and gives the panels back their shares', () => {
		// Player and Graph out of a page corpus's three columns: Results and the views share what is left.
		let state = popOut(popOut(docked(THREE_COLUMNS), 'player'), 'graph');
		expect((state.layout.root as SplitConfig).splitPoints).toEqual([0.5161]);
		const moved = {
			...state.layout,
			root: { ...(state.layout.root as SplitConfig), splitPoints: [0.4] },
		};
		state = dockBack({ ...state, layout: moved as LayoutConfig }, 'player');
		// Results and the views 4 to 6 of the room they had, 0.62; the Player its 0.38 between them.
		expect((state.layout.root as SplitConfig).splitPoints).toEqual([0.248, 0.628]);
		expect(dockBack(state, 'graph')).toEqual(
			docked({
				root: columns([['results'], ['player'], ['atlas', 'graph', 'tree']], [0.248, 0.628]),
			}),
		);
	});

	it('leaves every pane its minimum when the others were narrowed while it was out', () => {
		const out = popOut(docked(THREE_COLUMNS), 'player');
		const narrowed = {
			...out.layout,
			root: { ...(out.layout.root as SplitConfig), splitPoints: [0.1] },
		};
		const back = dockBack({ ...out, layout: narrowed as LayoutConfig }, 'player').layout;
		// Its own column again, between the two, the results kept at the least the library allows.
		expect(back.root).toEqual({
			direction: 'horizontal',
			views: [['results'], ['player'], ['atlas', 'graph', 'tree']].map((tabs) => ({
				tabs,
				activeTabIndex: 0,
			})),
			splitPoints: [0.1001, 0.4656],
		});
		expect(() => validateConfig(back, registry)).not.toThrow();
	});

	it('comes back where it stood when a panel beside it was closed while it was out', () => {
		const out = popOut(docked(THREE_COLUMNS), 'player');
		const back = dockBack({ ...out, layout: closePanel(out.layout, 'results') }, 'player');
		expect(back.layout.root).toEqual({
			direction: 'horizontal',
			views: [['player'], ['atlas', 'graph', 'tree']].map((tabs) => ({ tabs, activeTabIndex: 0 })),
			splitPoints: [0.5588],
		});
	});

	it.each([
		[
			'the player, Graph moved to the results: its own column, between the two',
			'player',
			(shown: LayoutConfig) => openPanel(closePanel(shown, 'graph'), 'graph', 'results'),
			[
				{ tabs: ['results', 'graph'], activeTabIndex: 1 },
				{ tabs: ['player'], activeTabIndex: 0 },
				{ tabs: ['atlas', 'tree'], activeTabIndex: 0 },
			],
		],
		[
			'the atlas, Graph moved to the results: beside Tree, in front',
			'atlas',
			(shown: LayoutConfig) => openPanel(closePanel(shown, 'graph'), 'graph', 'results'),
			[
				{ tabs: ['results', 'graph'], activeTabIndex: 1 },
				{ tabs: ['player'], activeTabIndex: 0 },
				{ tabs: ['atlas', 'tree'], activeTabIndex: 0 },
			],
		],
		[
			'the player, Graph opened beside the results: its own column, between the two',
			'player',
			(shown: LayoutConfig) => openPanel(shown, 'graph', 'results'),
			[
				{ tabs: ['results', 'graph'], activeTabIndex: 1 },
				{ tabs: ['player'], activeTabIndex: 0 },
				{ tabs: ['atlas', 'tree'], activeTabIndex: 0 },
			],
			closePanel(THREE_COLUMNS, 'graph'),
		],
	] as const)(
		'keeps its place when a tab was moved or opened in another group while it was out: %s',
		(_, id, edit, views, before = THREE_COLUMNS) => {
			const out = popOut(docked(before), id);
			expect(dockBack({ ...out, layout: edit(out.layout) }, id).layout.root).toEqual({
				direction: 'horizontal',
				views,
				splitPoints: [0.32, 0.7],
			});
		},
	);

	it('joins the group holding most of the tabs it stood with when the splits themselves changed', () => {
		// Atlas out of [atlas, graph, tree, player]; then the columns made rows, Graph moved in with the results.
		const before = openPanel(closePanel(THREE_COLUMNS, 'player'), 'player', 'tree');
		const out = popOut(docked(before), 'atlas');
		const root: NodeConfig = {
			direction: 'vertical',
			views: [
				{ tabs: ['results', 'graph'], activeTabIndex: 1 },
				{ tabs: ['tree', 'player'], activeTabIndex: 0 },
			],
			splitPoints: [0.5],
		};
		const back = dockBack({ ...out, layout: { ...out.layout, root } }, 'atlas');
		expect(tabsOfGroup(back.layout, 'atlas')).toEqual(['tree', 'player', 'atlas']);
	});

	it('comes back behind the tabs it stood beside when the dock was arranged otherwise while it was out', () => {
		// The Tree out, then the Results closed and opened again as a tab beside the views: no edit home can take.
		const out = popOut(docked(THREE_COLUMNS), 'tree');
		const moved = openPanel(closePanel(out.layout, 'results'), 'results', 'atlas');
		const back = dockBack({ ...out, layout: moved }, 'tree');
		expect(tabsOfGroup(back.layout, 'atlas')).toEqual(['atlas', 'graph', 'results', 'tree']);
		expect(() => validateConfig(back.layout, registry)).not.toThrow();
	});

	it('maximizes no popped-out panel, which a maximized view may not be', () => {
		const out = popOut(docked(THREE_COLUMNS), 'graph').layout;
		expect(() => validateConfig(maximizePanel(out, 'graph'), registry)).not.toThrow();
	});
});

/** Every order of `xs`. */
function orders<T>(xs: readonly T[]): T[][] {
	return xs.length === 0
		? [[]]
		: xs.flatMap((x, i) =>
				orders([...xs.slice(0, i), ...xs.slice(i + 1)]).map((rest) => [x, ...rest]),
			);
}

/** The orders the panels that went out in the order `out` come back in: every one of up to four panels; of five and six,
 *  whose pairs of orders are 610,000, the same order, its reverse and one that is neither. */
const backs = <T>(out: readonly T[]): T[][] =>
	out.length <= 4
		? orders(out)
		: [[...out], out.toReversed(), [...out.slice(2), ...out.slice(0, 2)]];

/** Every non-empty subset of `xs`. */
function subsets<T>(xs: readonly T[]): T[][] {
	return xs
		.reduce<T[][]>((all, x) => [...all, ...all.map((some) => [...some, x])], [[]])
		.filter((some) => some.length > 0);
}

/** The tabs of the group holding `id`, in order. */
function tabsOfGroup(config: LayoutConfig, id: Id): Id[] {
	const walk = (node: NodeConfig): Id[] | undefined =>
		'splitPoints' in node
			? node.views.map(walk).find((tabs) => tabs !== undefined)
			: node.tabs.includes(id)
				? [...node.tabs]
				: undefined;
	return config.root === undefined ? [] : (walk(config.root) ?? []);
}

describe('reading a stored layout', () => {
	it('accepts a layout of known panels and calls anything else unreadable', () => {
		expect(readStoredLayout(JSON.parse(JSON.stringify(BESIDE)), PANELS)).toEqual({
			status: 'ok',
			layout: BESIDE,
		});
		expect(readStoredLayout({ root: { tabs: ['gone'], activeTabIndex: 0 } }, PANELS).status).toBe(
			'unreadable',
		);
		expect(readStoredLayout({ root: { tabs: [] } }, PANELS).status).toBe('unreadable');
		expect(readStoredLayout('not a layout', PANELS).status).toBe('unreadable');
	});

	it('docks the panels a stored layout had popped out, since no window survives a reload', () => {
		expect(readStoredLayout({ popouts: ['atlas', 'results'] }, PANELS)).toEqual({
			status: 'ok',
			layout: { root: { tabs: ['atlas', 'results'], activeTabIndex: 1 } },
		});
	});
});
