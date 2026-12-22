import { type VariantProps, tv } from 'tailwind-variants';

// Part names follow shadcn; `layout` and `size` set on the root reach the parts through `group/empty`.
export const emptyVariants = tv({
	slots: {
		root: 'group/empty flex w-full min-w-0 flex-1 text-balance',
		header: [
			'flex max-w-sm flex-col items-center gap-1 text-center',
			'group-data-[layout=horizontal]/empty:items-start group-data-[layout=horizontal]/empty:text-left',
			'group-data-[align=start]/empty:items-start group-data-[align=start]/empty:text-left',
		],
		title: [
			'text-foreground text-base font-medium',
			'transition-[translate,opacity] duration-(--duration-base) ease-(--ease-ui-out) starting:translate-y-[0.3em] starting:opacity-0 motion-reduce:transition-none',
			'group-data-[size=sm]/empty:text-sm group-data-[size=lg]/empty:text-lg',
		],
		description: [
			'text-muted-foreground text-sm/relaxed [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary',
			'transition-[translate,opacity] delay-75 duration-(--duration-base) ease-(--ease-ui-out) starting:translate-y-[0.3em] starting:opacity-0 motion-reduce:transition-none',
			'group-data-[size=sm]/empty:text-[0.8125rem]/relaxed',
		],
		content: [
			'flex w-full max-w-sm min-w-0 flex-row flex-wrap items-center justify-center gap-2 text-sm text-balance',
			'group-data-[layout=horizontal]/empty:w-auto group-data-[layout=horizontal]/empty:justify-end',
			'group-data-[align=start]/empty:justify-start',
		],
	},
	variants: {
		variant: {
			default: {},
			outline: { root: 'border-border-strong rounded-lg border border-dashed' },
			card: { root: 'bg-card rounded-lg border' },
		},
		layout: {
			vertical: { root: 'flex-col items-center justify-center text-center' },
			horizontal: {
				root: 'flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between',
			},
		},
		align: {
			center: {},
			// Left-aligned in a vertical layout, for an empty list inside a panel whose text starts at its edge.
			start: { root: 'items-start text-left' },
		},
		size: {
			sm: { root: 'gap-2 py-4' },
			default: { root: 'gap-4 p-6 md:p-10' },
			lg: { root: 'gap-6 p-8 md:p-16' },
		},
	},
	defaultVariants: { variant: 'default', layout: 'vertical', align: 'center', size: 'default' },
});

/** The art above the title: as it is, or an icon on a toned tile. */
export const emptyMediaVariants = tv({
	base: [
		'flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0',
		'transition-[scale,opacity] duration-(--duration-base) ease-(--ease-ui-out) starting:scale-75 starting:opacity-0 motion-reduce:transition-none',
	],
	variants: {
		variant: {
			default: 'mb-1 group-data-[layout=horizontal]/empty:mb-0',
			icon: "mb-2 size-10 rounded-md group-data-[layout=horizontal]/empty:mb-0 [&_svg:not([class*='size-'])]:size-5",
		},
		tone: {
			neutral: '',
			primary: '',
			success: '',
			warning: '',
			destructive: '',
		},
	},
	compoundVariants: [
		{ variant: 'icon', tone: 'neutral', class: 'bg-muted text-muted-foreground' },
		{ variant: 'icon', tone: 'primary', class: 'bg-primary/12 text-primary' },
		{ variant: 'icon', tone: 'success', class: 'bg-success/14 text-success' },
		{ variant: 'icon', tone: 'warning', class: 'bg-warning/18 text-warning' },
		{ variant: 'icon', tone: 'destructive', class: 'bg-destructive/12 text-destructive-ink' },
		{ variant: 'default', tone: 'neutral', class: 'text-muted-foreground' },
		{ variant: 'default', tone: 'primary', class: 'text-primary' },
		{ variant: 'default', tone: 'success', class: 'text-success' },
		{ variant: 'default', tone: 'warning', class: 'text-warning' },
		{ variant: 'default', tone: 'destructive', class: 'text-destructive-ink' },
	],
	defaultVariants: { variant: 'default', tone: 'neutral' },
});

export type EmptyVariant = NonNullable<VariantProps<typeof emptyVariants>['variant']>;
export type EmptyLayout = NonNullable<VariantProps<typeof emptyVariants>['layout']>;
export type EmptyAlign = NonNullable<VariantProps<typeof emptyVariants>['align']>;
export type EmptySize = NonNullable<VariantProps<typeof emptyVariants>['size']>;
export type EmptyMediaVariant = NonNullable<VariantProps<typeof emptyMediaVariants>['variant']>;
export type EmptyMediaTone = NonNullable<VariantProps<typeof emptyMediaVariants>['tone']>;
