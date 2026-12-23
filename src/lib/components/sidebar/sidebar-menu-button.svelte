<script lang="ts" module>
	import { tv, type VariantProps } from 'tailwind-variants';

	export const sidebarMenuButtonVariants = tv({
		base: 'ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground active:bg-sidebar-accent active:text-sidebar-accent-foreground data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground relative gap-2 rounded-md text-left text-sm transition-[width,height,padding,background-color] group-has-data-[sidebar=menu-action]/menu-item:pr-8 group-data-[collapsible=icon]:size-8! focus-visible:ring-2 data-[active=true]:font-medium peer/menu-button group/menu-button flex w-full items-center overflow-hidden outline-hidden disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 [&>svg:first-child]:text-muted-foreground [&>svg:first-child]:stroke-[1.5] hover:[&>svg:first-child]:text-current data-[active=true]:[&>svg:first-child]:text-primary [&>span:last-child]:truncate',
		variants: {
			variant: {
				default: 'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
				outline:
					'bg-background hover:bg-sidebar-accent hover:text-sidebar-accent-foreground shadow-[0_0_0_1px_var(--sidebar-border)] hover:shadow-[0_0_0_1px_var(--sidebar-accent)]',
			},
			size: {
				default:
					'h-8 px-1.5 text-sm group-data-[collapsible=icon]:px-1.5! [&>svg:first-child]:size-5',
				sm: 'h-7 px-2 text-xs',
				lg: 'h-12 px-2 text-sm group-data-[collapsible=icon]:px-0!',
			},
		},
		defaultVariants: {
			variant: 'default',
			size: 'default',
		},
	});

	export type SidebarMenuButtonVariant = VariantProps<typeof sidebarMenuButtonVariants>['variant'];
	export type SidebarMenuButtonSize = VariantProps<typeof sidebarMenuButtonVariants>['size'];
</script>

<script lang="ts">
	import * as Tooltip from '../tooltip/index.js';
	import { cn, type WithElementRef, type WithoutChildrenOrChild } from '../../utils/index.js';
	import { mergeProps, type Tooltip as TooltipPrimitive } from 'bits-ui';
	import type { ComponentProps, Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { useSidebar } from './context.svelte.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		variant = 'default',
		size = 'default',
		isActive = false,
		tooltipContent,
		tooltipContentProps,
		tooltipOpen = $bindable(false),
		tooltipProps,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLButtonElement>, HTMLButtonElement> & {
		isActive?: boolean;
		variant?: SidebarMenuButtonVariant;
		size?: SidebarMenuButtonSize;
		tooltipContent?: Snippet | string;
		tooltipContentProps?: WithoutChildrenOrChild<ComponentProps<typeof Tooltip.Content>>;
		/** Whether the tooltip is open; bindable, so an app can close it or keep it shut. */
		tooltipOpen?: boolean;
		/** The tooltip's own behaviour: `disabled` holds it shut, `onOpenChange` hears it, `delayDuration` and
		 *  `ignoreNonKeyboardFocus` time it. Its content and side are `tooltipContent` and `tooltipContentProps`. */
		tooltipProps?: Omit<TooltipPrimitive.RootProps, 'open' | 'children' | 'tether' | 'triggerId'>;
		child?: Snippet<[{ props: Record<string, unknown> }]>;
	} = $props();

	const sidebar = useSidebar();

	const buttonProps = $derived({
		class: cn(sidebarMenuButtonVariants({ variant, size }), className),
		'data-slot': 'sidebar-menu-button',
		'data-sidebar': 'menu-button',
		'data-size': size,
		'data-active': isActive,
		...restProps,
	});
</script>

{#snippet Button({ props }: { props?: Record<string, unknown> })}
	{@const mergedProps = mergeProps(buttonProps, props)}
	{#if child}
		{@render child({ props: mergedProps })}
	{:else}
		<button bind:this={ref} {...mergedProps}>
			{@render children?.()}
		</button>
	{/if}
{/snippet}

<!-- No tooltip in the phone-width sheet: it never shows there, and a tooltip's own Escape handler
     would take the key the sheet closes on. -->
{#if !tooltipContent || sidebar.isMobile}
	{@render Button({})}
{:else}
	<Tooltip.Root bind:open={tooltipOpen} {...tooltipProps}>
		<Tooltip.Trigger>
			{#snippet child({ props })}
				{@render Button({ props })}
			{/snippet}
		</Tooltip.Trigger>
		<Tooltip.Content
			side="right"
			align="center"
			hidden={sidebar.state !== 'collapsed'}
			{...tooltipContentProps}
		>
			{#if typeof tooltipContent === 'string'}
				{tooltipContent}
			{:else if tooltipContent}
				{@render tooltipContent()}
			{/if}
		</Tooltip.Content>
	</Tooltip.Root>
{/if}
