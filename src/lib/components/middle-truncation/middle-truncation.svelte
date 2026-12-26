<script lang="ts">
	// The idea is Baby UI's `middle-truncation` (https://github.com/kanakkholwal/baby-ui); this one is CSS alone and
	// measures nothing. A name on one line that gives way in its middle where it does not fit, so that its end stays: what
	// tells names of one kind apart (a year, a page, a number) stands there. Its text is whole and in order, so it is read
	// aloud and copied as one name, and it is its own tooltip. Its box needs a width of its own (`flex-1`, `w-*`): one that
	// shrinks to its text may cut a name there is room for.
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import { parted, room } from './parted.js';

	let {
		text,
		class: className,
		...rest
	}: Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & { text: string } = $props();

	const parts = $derived(parted(text));
</script>

<span
	data-slot="middle-truncation"
	title={text}
	class={cn('block min-w-0 truncate', className)}
	{...rest}
	>{#if parts[0] !== ''}<span
			class="inline-block truncate align-bottom"
			style:max-width="calc(100% - {room(parts[1])}ch)">{parts[0]}</span
		>{/if}{parts[1]}</span
>
