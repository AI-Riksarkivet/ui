<script lang="ts">
	// A dock of three panels an app would give, one of them unavailable, with what a test drives and reads.
	import {
		Dock,
		type Arranged,
		type DockHandle,
		type DockPanel,
	} from '../../src/lib/components/dock/index.js';

	let {
		initial,
		main,
		bring,
		onchange,
		onfollow,
	}: {
		initial: Arranged;
		main?: string;
		bring?: (at: Arranged, id: string, beside?: string) => Arranged;
		onchange?: (at: Arranged) => void;
		onfollow?: (href: string) => void;
	} = $props();

	// svelte-ignore state_referenced_locally
	let arranged = $state.raw(initial);
	let dock = $state<DockHandle>();
	let given = $state(['list', 'map', 'log']);
	let blocked = $state<string | null>('it has no places');

	export const handle = () => dock!;
	export const allow = () => (blocked = null);
	export const give = (ids: string[]) => (given = ids);

	const all: DockPanel[] = $derived([
		{ id: 'list', title: 'List', group: 'Items', about: 'every item', content: list },
		{ id: 'map', title: 'Map', group: 'Items', unavailable: blocked, content: map },
		{ id: 'log', title: 'Log', group: 'History', note: 'Set up…', content: log },
	]);
	const panels = $derived(all.filter((panel) => given.includes(panel.id)));
</script>

{#snippet list()}
	<ul>
		<li><button>First</button></li>
		<li><button>Second</button></li>
	</ul>
{/snippet}
{#snippet map()}<p>The map</p>{/snippet}
{#snippet log()}<p>The log</p>{/snippet}

<Dock
	bind:this={dock}
	bind:arranged={
		() => arranged,
		(next) => {
			arranged = next;
			onchange?.(next);
		}
	}
	{panels}
	{main}
	{bring}
	{onfollow}
/>
