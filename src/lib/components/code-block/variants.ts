import { type VariantProps, tv } from 'tailwind-variants';

// Code, commands and logs on the quiet band. Parts read the root's variant and size through group-data, so each part
// stays a plain element.
export const codeBlockVariants = tv({
	slots: {
		root: [
			'group/code-block relative flex w-full min-w-0 flex-col overflow-hidden rounded-none text-sm',
			'has-[>[data-slot=code-block-content]:focus-visible]:ring-ring has-[>[data-slot=code-block-content]:focus-visible]:ring-2',
		],
		header: 'text-muted-foreground flex min-w-0 shrink-0 items-center gap-2 px-3 pt-2',
		title: 'text-muted-foreground min-w-0 truncate text-[0.6875rem] tracking-[0.07em] uppercase',
		// In a header the actions sit at its end; placed straight in the root they float over the code.
		actions: [
			'ms-auto flex shrink-0 items-center gap-1',
			'[[data-slot=code-block]>&]:absolute [[data-slot=code-block]>&]:end-2 [[data-slot=code-block]>&]:top-2 [[data-slot=code-block]>&]:z-10',
		],
		content: [
			'min-h-0 min-w-0 overflow-auto px-3 py-3 text-start font-mono text-xs leading-relaxed outline-none',
			'group-has-data-[slot=code-block-header]/code-block:pt-1.5 group-has-data-[slot=code-block-footer]/code-block:pb-1.5',
			'data-wrap:wrap-break-word data-wrap:whitespace-pre-wrap',
		],
		code: 'grid min-h-lh min-w-max content-start in-data-numbered:grid-cols-[auto_1fr] in-data-wrap:min-w-0',
		footer: 'text-muted-foreground flex min-w-0 shrink-0 items-center gap-2 px-3 pb-2 text-xs',
	},
	variants: {
		variant: {
			default: { root: 'bg-muted text-foreground' },
			destructive: { root: 'bg-destructive/10 text-foreground' },
		},
		size: {
			default: {},
			sm: { content: 'px-2.5 py-2' },
		},
	},
	defaultVariants: { variant: 'default', size: 'default' },
});

export type CodeBlockVariant = NonNullable<VariantProps<typeof codeBlockVariants>['variant']>;
export type CodeBlockSize = NonNullable<VariantProps<typeof codeBlockVariants>['size']>;

// A line bleeds to the block's edge so its tint spans it; numbers come from a CSS counter, so a copied selection
// carries none.
export const codeBlockLineVariants = tv({
	base: [
		'relative -mx-3 block min-h-lh px-3',
		'after:text-muted-foreground after:absolute after:start-0.5 after:top-0 after:select-none',
		'in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line]',
		'in-data-numbered:before:text-muted-foreground in-data-numbered:before:min-w-6 in-data-numbered:before:text-end in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none',
	],
	variants: {
		variant: {
			default: '',
			added: "bg-success/12 after:content-['+']",
			removed: "bg-destructive/10 after:content-['−']",
			highlighted: 'bg-accent',
		},
	},
	defaultVariants: { variant: 'default' },
});

export type CodeBlockLineVariant = NonNullable<
	VariantProps<typeof codeBlockLineVariants>['variant']
>;
