<script lang="ts">
	import { Checkbox as BitsCheckbox, type WithoutChildrenOrChild } from 'bits-ui';
	import { cn } from '../../utils/cn.js';

	let {
		ref = $bindable(null),
		checked = $bindable(false),
		indeterminate = $bindable(false),
		class: className,
		...rest
	}: WithoutChildrenOrChild<BitsCheckbox.RootProps> = $props();
</script>

<BitsCheckbox.Root
	bind:ref
	bind:checked
	bind:indeterminate
	data-slot="checkbox"
	class={cn(
		'border-field-line bg-card data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=checked]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground data-[state=indeterminate]:border-primary focus-visible:ring-ring focus-visible:ring-offset-background aria-invalid:border-destructive peer size-4 shrink-0 rounded-xs border transition-colors duration-(--duration-fast) outline-none focus-visible:ring-2 focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50',
		className,
	)}
	{...rest}
>
	{#snippet children({ checked, indeterminate })}
		<div
			data-slot="checkbox-indicator"
			class="flex size-full items-center justify-center text-current transition-none"
		>
			<!-- Both marks are there all the time, so that the one that comes is drawn; the one that goes is gone at once. -->
			<svg
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
				class="size-3.5"
			>
				{#each [{ d: 'M4 12l5 5L20 6', isOn: checked && !indeterminate }, { d: 'M5 12h14', isOn: indeterminate }] as { d, isOn } (d)}
					<path
						{d}
						pathLength="1"
						stroke-dasharray="1"
						class={isOn
							? 'transition-[stroke-dashoffset] duration-(--duration-slow) ease-(--ease-ui-out) [stroke-dashoffset:0]'
							: 'opacity-0 [stroke-dashoffset:1]'}
					/>
				{/each}
			</svg>
		</div>
	{/snippet}
</BitsCheckbox.Root>
