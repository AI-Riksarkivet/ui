<script lang="ts">
	// A row of counts, one per state, each a pressable filter. Every state has a block in the accent ramp, and a bar
	// under the row gives each state its share of the whole in the same blocks, so where the work sits reads at a
	// glance and in the person's own colour. A count rolls to its new value (it stands still under reduced motion), and
	// each filter is a toggle button whose pressed state assistive tech reads (`aria-pressed`), its name the label and
	// the count.
	//
	// `size="sm"` is the strip as one line of a toolbar: each filter its mark, its name and its count on the control
	// height, with no bar. An item given a `tone` wears that status's mark there, so the strip and the rows it filters
	// say a state the same way.
	import { RollingDigits } from '../rolling-digits/index.js';
	import { StatusMark } from '../status-mark/index.js';
	import { cn } from '../../utils/cn.js';
	import { rampStep, shares, type StateStripItem, toggle } from './strip.js';

	let {
		items,
		pressed = $bindable([]),
		onPressedChange,
		label,
		multiple = true,
		format,
		bar = true,
		size = 'default',
		class: className,
	}: {
		/** The states, in the order they are shown. */
		items: StateStripItem[];
		/** The values of the pressed filters, in the strip's order. Bindable. */
		pressed?: string[];
		/** Called with the pressed values after each press. */
		onPressedChange?: (pressed: string[]) => void;
		/** The group's name, e.g. "Filter by state". */
		label: string;
		/** Press several at once (on by default), or one, which replaces the other. */
		multiple?: boolean;
		/** Formats a count, e.g. a cap ("99+"); its digits roll. */
		format?: (count: number) => string;
		/** Draw the bar of shares under the row (on by default); off where the counts alone are the point. */
		bar?: boolean;
		/** `sm` is one line, a toolbar's height, with no bar. */
		size?: 'default' | 'sm';
		class?: string;
	} = $props();

	const parts = $derived(shares(items));

	function press(value: string): void {
		const next = toggle(
			pressed,
			value,
			items.map((i) => i.value),
			multiple,
		);
		pressed = next;
		onPressedChange?.(next);
	}
</script>

{#snippet block(i: number, item: StateStripItem)}
	{#if size === 'sm' && item.tone}
		<StatusMark tone={item.tone} />
	{:else}
		<span
			aria-hidden="true"
			data-slot="state-strip-block"
			class={[size === 'sm' ? 'size-2' : 'size-2.5', 'shrink-0']}
			style:background-color="var(--block-{rampStep(i, items.length)})"
		></span>
	{/if}
{/snippet}

<div data-slot="state-strip" data-size={size} class={cn('flex flex-col gap-1.5', className)}>
	<div role="group" aria-label={label} class="flex flex-wrap gap-px">
		{#each items as item, i (item.value)}
			{@const on = pressed.includes(item.value)}
			{#if size === 'sm'}
				<button
					type="button"
					data-slot="state-strip-item"
					data-value={item.value}
					aria-pressed={on}
					class="group/state text-muted-foreground hover:bg-accent hover:text-foreground aria-pressed:bg-secondary aria-pressed:text-secondary-foreground focus-visible:ring-ring inline-flex h-8 items-center gap-2 rounded-md px-2.5 text-sm whitespace-nowrap transition-colors duration-(--duration-fast) outline-none focus-visible:ring-2"
					onclick={() => press(item.value)}
				>
					{@render block(i, item)}
					<span>{item.label}</span>
					<RollingDigits
						value={item.count}
						{format}
						live={false}
						class="text-foreground group-aria-pressed/state:text-secondary-foreground"
					/>
				</button>
			{:else}
				<button
					type="button"
					data-slot="state-strip-item"
					data-value={item.value}
					aria-pressed={on}
					class="group/state hover:bg-accent aria-pressed:bg-secondary aria-pressed:text-secondary-foreground focus-visible:ring-ring focus-visible:ring-offset-background flex min-w-24 flex-col items-start gap-1 rounded-md px-3 py-2 text-left transition-[background-color,color] duration-(--duration-fast) outline-none focus-visible:ring-2 focus-visible:ring-offset-1 aria-pressed:inset-ring-primary aria-pressed:inset-ring-1"
					onclick={() => press(item.value)}
				>
					<span class="flex items-center gap-1.5">
						{@render block(i, item)}
						<span
							class="text-muted-foreground group-aria-pressed/state:text-secondary-foreground text-xs"
							>{item.label}</span
						>
					</span>
					<RollingDigits value={item.count} {format} live={false} class="text-lg" />
				</button>
			{/if}
		{/each}
	</div>
	{#if bar && size !== 'sm'}
		<div
			aria-hidden="true"
			data-slot="state-strip-bar"
			class="bg-muted flex h-1.5 w-full gap-px overflow-hidden rounded-full"
		>
			{#each items as item, i (item.value)}
				<span
					class="h-full basis-0 transition-[flex-grow] duration-(--duration-slow) ease-(--ease-ui-out) motion-reduce:transition-none"
					style:flex-grow={parts[i] ?? 0}
					style:background-color="var(--block-{rampStep(i, items.length)})"
				></span>
			{/each}
		</div>
	{/if}
</div>
