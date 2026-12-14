<script lang="ts">
	// The toaster, on svelte-sonner (an optional peer: the app owns the one copy, since its toast queue is a module
	// global), styled from the tokens rather than sonner's own palette. Sonner owns the stacking, the swipe, the
	// timing and the live region; this file owns the look and one glyph per type. Import `toast` from here too, so the
	// queue a page writes to is the one this toaster reads.
	import CircleAlert from '@lucide/svelte/icons/circle-alert';
	import CircleCheck from '@lucide/svelte/icons/circle-check';
	import Info from '@lucide/svelte/icons/info';
	import LoaderCircle from '@lucide/svelte/icons/loader-circle';
	import TriangleAlert from '@lucide/svelte/icons/triangle-alert';
	import type { ComponentProps } from 'svelte';
	import { Toaster as Sonner, type ToasterProps } from 'svelte-sonner';
	import { TOAST_CLASSES } from './classes.js';

	type IconProp = ComponentProps<typeof Sonner>['successIcon'];

	let {
		position = 'bottom-right',
		visibleToasts = 4,
		closeButton = true,
		gap = 8,
		toastOptions,
		...restProps
	}: ToasterProps = $props();
</script>

{#snippet successIcon()}<CircleCheck aria-hidden="true" />{/snippet}
{#snippet errorIcon()}<CircleAlert aria-hidden="true" />{/snippet}
{#snippet warningIcon()}<TriangleAlert aria-hidden="true" />{/snippet}
{#snippet infoIcon()}<Info aria-hidden="true" />{/snippet}
{#snippet loadingIcon()}<LoaderCircle
		aria-hidden="true"
		class="animate-spin motion-reduce:animate-[spin_2s_linear_infinite]"
	/>{/snippet}

<Sonner
	{position}
	{visibleToasts}
	{closeButton}
	{gap}
	successIcon={successIcon as unknown as IconProp}
	errorIcon={errorIcon as unknown as IconProp}
	warningIcon={warningIcon as unknown as IconProp}
	infoIcon={infoIcon as unknown as IconProp}
	loadingIcon={loadingIcon as unknown as IconProp}
	toastOptions={{ unstyled: true, classes: TOAST_CLASSES, ...toastOptions }}
	{...restProps}
/>
