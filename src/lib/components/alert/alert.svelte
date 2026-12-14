<script lang="ts">
	// An inline message with a tone. How it is announced is the occasion's, not the tone's (`live`): a state the page
	// shows once a read lands is polite (`role="status"`, the default), the outcome of the reader's own action is
	// assertive (`role="alert"`), a refusal above all; `role` overrides both. A dismissible alert folds
	// its row shut when closed, so what is below rises rather than jumps.
	import XIcon from '@lucide/svelte/icons/x';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { WithElementRef } from '../../utils/types.js';
	import {
		ALERT_ROLE,
		type AlertLive,
		type AlertSize,
		type AlertVariant,
		alertCollapse,
		alertVariants,
	} from './variants.js';

	let {
		ref = $bindable(null),
		variant = 'info',
		size = 'default',
		live = 'polite',
		dismissible = false,
		dismissLabel = 'Dismiss',
		open = $bindable(),
		onOpenChange,
		role,
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		variant?: AlertVariant;
		size?: AlertSize;
		/** `polite` for a state on the page (the default), `assertive` for the outcome of the reader's action. */
		live?: AlertLive;
		/** Show a close button. */
		dismissible?: boolean;
		/** The close button's accessible name. */
		dismissLabel?: string;
		/** Shown or folded away. Bindable; left unset, the alert owns it. */
		open?: boolean;
		onOpenChange?: (open: boolean) => void;
	} = $props();

	let ownOpen = $state(true);
	const shown = $derived(open ?? ownOpen);
	const foldable = $derived(dismissible || open !== undefined);
	const fold = alertCollapse();

	function close(): void {
		if (open === undefined) ownOpen = false;
		else open = false;
		onOpenChange?.(false);
	}
</script>

{#snippet body()}
	<div
		bind:this={ref}
		data-slot="alert"
		data-variant={variant}
		role={role ?? ALERT_ROLE[live]}
		class={cn(alertVariants({ variant, size }), dismissible && 'pr-10', className)}
		{...restProps}
	>
		{@render children?.()}
		{#if dismissible}
			<button
				type="button"
				data-slot="alert-dismiss"
				aria-label={dismissLabel}
				onclick={close}
				class="text-muted-foreground hover:text-foreground focus-visible:ring-ring absolute top-2 right-2 inline-flex size-6 items-center justify-center rounded-none transition-colors duration-(--duration-fast) outline-none focus-visible:ring-2"
			>
				<XIcon class="size-3.5" aria-hidden="true" />
			</button>
		{/if}
	</div>
{/snippet}

{#if foldable}
	<div data-slot="alert-collapse" data-open={shown} inert={!shown} class={fold.root()}>
		<div class={fold.inner()}>{@render body()}</div>
	</div>
{:else}
	{@render body()}
{/if}
