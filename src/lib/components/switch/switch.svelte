<script lang="ts">
	import { Switch } from 'bits-ui';
	import { cn } from '../../utils/index.js';

	let {
		checked = $bindable(false),
		class: className,
		...rest
	}: {
		checked?: boolean;
		class?: string;
		'aria-label'?: string;
		/** A field's wiring (`Field.Root` hands these to its control), so a field's label names the switch. */
		id?: string;
		'aria-describedby'?: string;
		'aria-invalid'?: boolean | 'true' | 'false';
		'aria-required'?: boolean | 'true' | 'false';
		/** Fires on user interaction only, like the Slider's `onValueChange`. Lets a caller whose truth
		 *  lives in a PROP write straight to that prop instead of mirroring it into local `$state` and
		 *  syncing back with an `$effect` — a mirror goes stale the moment the parent replaces the prop,
		 *  and then overwrites it. Reaches `Switch.Root` through `...rest`; declared here so it type-checks. */
		onCheckedChange?: (checked: boolean) => void;
		/** Reaches `Switch.Root` through `...rest` and always has — declared here because a prop that
		 *  works at runtime and fails svelte-check is a prop nobody can use. A caller with an in-flight
		 *  write needs it: a switch that can be toggled again mid-request sends the opposite value at
		 *  the server's own pace. */
		disabled?: boolean;
	} = $props();
</script>

<Switch.Root
	bind:checked
	data-slot="switch"
	class={cn(
		'group/switch inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border border-transparent transition-colors duration-(--duration-fast)',
		'focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none',
		'data-[state=checked]:bg-primary data-[state=unchecked]:bg-field-line',
		// Disabled it is the quiet band of any disabled control, on or off told by where its thumb stands.
		'disabled:border-border-strong disabled:cursor-not-allowed data-[state=checked]:disabled:bg-muted data-[state=unchecked]:disabled:bg-muted',
		className,
	)}
	{...rest}
>
	<Switch.Thumb
		class="bg-background group-disabled/switch:bg-muted-foreground pointer-events-none block size-3.5 rounded-full shadow-xs origin-left transition-transform duration-(--duration-base) ease-(--ease-ui-out) motion-safe:group-active/switch:scale-x-[1.2] data-[state=checked]:origin-right data-[state=checked]:translate-x-[1.125rem] data-[state=unchecked]:translate-x-0.5"
	/>
</Switch.Root>
