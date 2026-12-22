<script lang="ts" module>
	import { cn, type WithElementRef } from '../../utils/index.js';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import { type VariantProps, tv } from 'tailwind-variants';

	// Quiet: the label is sentence case and medium at the text step (`text-sm`; the compact `xs` at `text-xs`), the
	// primary a solid high-contrast fill in the accent, the secondary a faint tint of the text colour, which is every
	// other button. Neither needs an edge: its label names it, so WCAG 2.2 § 1.4.11 asks 3:1 of the label alone. Outline
	// is an option of a set, a hairline round it until it is chosen. A pressed toggle, whatever its variant, takes the
	// accent's tint and its text. A ghost is told from body text by colour: muted text, which takes the foreground while
	// hovered, focused or open. A press sinks by a pixel.
	// Disabled is a quiet band with muted text, never the variant faded: the variants at 45% opacity measure as low as
	// 2.1:1, while muted text on the band reads at 5.9:1 or better in every theme (DESIGN.md, Colour). A ghost has no fill
	// to quiet, and a band would make the one that cannot be pressed the most visible of its row: its words fade, to 3.1:1.
	export const buttonVariants = tv({
		base: "focus-visible:ring-ring focus-visible:ring-offset-background aria-invalid:ring-destructive/40 aria-invalid:border-destructive group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent text-sm leading-none font-medium whitespace-nowrap transition-[background-color,border-color,color,box-shadow,translate] duration-(--duration-fast) outline-none select-none focus-visible:ring-2 focus-visible:ring-offset-1 active:not-aria-[haspopup]:translate-y-px aria-invalid:ring-2 disabled:pointer-events-none disabled:text-muted-foreground aria-disabled:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
		variants: {
			variant: {
				default:
					'bg-primary text-primary-foreground hover:bg-primary-hover aria-expanded:bg-primary-hover disabled:bg-muted aria-disabled:bg-muted',
				outline:
					'border-border-strong text-foreground hover:bg-control aria-expanded:bg-control aria-pressed:bg-secondary aria-pressed:text-secondary-foreground aria-pressed:border-transparent',
				secondary:
					'bg-control text-foreground hover:bg-control-hover aria-expanded:bg-control-hover aria-pressed:bg-secondary aria-pressed:text-secondary-foreground aria-pressed:hover:bg-secondary-hover disabled:bg-muted aria-disabled:bg-muted',
				ghost:
					'text-muted-foreground hover:bg-control hover:text-foreground focus-visible:text-foreground aria-expanded:bg-control aria-expanded:text-foreground aria-pressed:bg-secondary aria-pressed:text-secondary-foreground disabled:text-muted-foreground/70 aria-disabled:text-muted-foreground/70 aria-disabled:hover:bg-transparent',
				destructive:
					'bg-destructive/12 text-destructive-ink hover:bg-destructive hover:text-destructive-foreground focus-visible:ring-destructive disabled:bg-muted aria-disabled:bg-muted',
				link: 'text-primary underline-offset-4 hover:underline',
			},
			size: {
				default:
					'h-8 gap-2 px-3 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5',
				xs: "h-6 gap-1 rounded-sm px-2 text-xs has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
				sm: "h-7 gap-1.5 rounded-sm px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3.5",
				lg: 'h-10 gap-2 px-4 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3',
				icon: 'size-8',
				'icon-xs': "size-6 rounded-sm [&_svg:not([class*='size-'])]:size-3",
				'icon-sm': 'size-7 rounded-sm',
				'icon-lg': 'size-10',
			},
		},
		defaultVariants: {
			variant: 'default',
			size: 'default',
		},
	});

	export type ButtonVariant = VariantProps<typeof buttonVariants>['variant'];
	export type ButtonSize = VariantProps<typeof buttonVariants>['size'];

	export type ButtonProps = WithElementRef<HTMLButtonAttributes> &
		WithElementRef<HTMLAnchorAttributes> & {
			variant?: ButtonVariant;
			size?: ButtonSize;
		};
</script>

<script lang="ts">
	let {
		class: className,
		variant = 'default',
		size = 'default',
		ref = $bindable(null),
		href = undefined,
		type = 'button',
		disabled,
		children,
		...restProps
	}: ButtonProps = $props();
</script>

{#if href}
	<a
		bind:this={ref}
		data-slot="button"
		class={cn(buttonVariants({ variant, size }), className)}
		href={disabled ? undefined : href}
		aria-disabled={disabled}
		role={disabled ? 'link' : undefined}
		tabindex={disabled ? -1 : undefined}
		{...restProps}
	>
		{@render children?.()}
	</a>
{:else}
	<button
		bind:this={ref}
		data-slot="button"
		class={cn(buttonVariants({ variant, size }), className)}
		{type}
		{disabled}
		{...restProps}
	>
		{@render children?.()}
	</button>
{/if}
