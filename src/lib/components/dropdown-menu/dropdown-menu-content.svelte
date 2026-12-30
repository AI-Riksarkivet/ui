<script lang="ts">
	import { DropdownMenu as BitsDropdownMenu, type WithoutChild } from 'bits-ui';
	import { cn } from '../../utils/cn.js';

	let {
		class: className,
		ref = $bindable(null),
		sideOffset = 4,
		collisionPadding = 8,
		children,
		...rest
	}: WithoutChild<BitsDropdownMenu.ContentProps> = $props();
</script>

<BitsDropdownMenu.Portal>
	<BitsDropdownMenu.Content
		bind:ref
		{sideOffset}
		{collisionPadding}
		class={cn(
			'bg-popover text-popover-foreground unfolds z-50 max-h-[var(--bits-dropdown-menu-content-available-height)] min-w-[8rem] overflow-x-hidden overflow-y-auto rounded-lg p-1 shadow-float outline-none',
			className,
		)}
		{...rest}
	>
		{@render children?.()}
	</BitsDropdownMenu.Content>
</BitsDropdownMenu.Portal>
