<script lang="ts">
	// The idea is Baby UI's `middle-truncation` (https://github.com/kanakkholwal/baby-ui); this one is CSS alone and
	// measures nothing. A name on one line that gives way in its middle where it does not fit, so that its end stays: what
	// tells names of one kind apart (a year, a page, a number) stands there. Its text is whole and in order, so it is read
	// aloud and copied as one name, and it is its own tooltip.
	//
	// The layout decides what fits, never a count of letters. The end takes no width where it is written, right after the
	// start, and an unseen copy of it at the box's end holds its room: so the start is cut only where the two do not fit,
	// the end never while the box holds it. The two are one line of text, not two boxes side by side, which a browser
	// would copy as two lines. Two parts are read aloud as two words, so what is read is the name whole, which stands
	// in no text and so is copied no second time.
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import { parted } from './parted.js';

	let {
		text,
		class: className,
		...rest
	}: Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & { text: string } = $props();

	const [head, end] = $derived(parted(text));
</script>

<span
	data-slot="middle-truncation"
	title={text}
	class={cn('relative flex min-w-0 overflow-hidden whitespace-pre', className)}
	{...rest}
	><span data-name={text} class="sr-only select-none before:content-[attr(data-name)]"></span><span
		aria-hidden="true"
		data-text
		class="min-w-0"
		>{#if head !== ''}<span class="inline-block max-w-full truncate align-bottom whitespace-pre"
				>{head}</span
			>{/if}<span class="inline-block w-0 align-bottom">{end}</span></span
	><span
		aria-hidden="true"
		data-end={end}
		class="invisible shrink-0 before:content-[attr(data-end)]"
	></span></span
>
