<script lang="ts">
	// Adapted from Baby UI's `command` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in this
	// package), re-skinned to this package's tokens. A group of rows under an optional heading.
	import { Command as CommandPrimitive, useId } from 'bits-ui';
	import { cn } from '../../utils/cn.js';
	import { commandFrame } from './variants.js';

	let {
		ref = $bindable(null),
		children,
		heading,
		value,
		class: classProp,
		...rest
	}: Omit<CommandPrimitive.GroupProps, 'value'> & {
		heading?: string;
		value?: string;
	} = $props();

	const styles = commandFrame();
	const fallback = `----${useId()}`;
</script>

<CommandPrimitive.Group
	bind:ref
	value={value ?? heading ?? fallback}
	data-slot="command-group"
	class={cn(classProp)}
	{...rest}
>
	{#if heading}
		<CommandPrimitive.GroupHeading class={styles.groupHeading()}
			>{heading}</CommandPrimitive.GroupHeading
		>
	{/if}
	<CommandPrimitive.GroupItems class={styles.groupItems()}>
		{@render children?.()}
	</CommandPrimitive.GroupItems>
</CommandPrimitive.Group>
