import { tv } from 'tailwind-variants';

// A quiet band with the table set into it: the header and the footer sit on the band.
export const diffTableVariants = tv({
	slots: {
		root: '@container w-full bg-muted p-1',
		header: 'flex items-center justify-between gap-3 px-2 pt-1.5 pb-2',
		title: 'text-foreground text-sm',
		counts: 'flex items-center gap-1.5',
		body: 'bg-background overflow-x-auto',
		table: 'w-full table-fixed border-collapse text-left text-sm',
		head: 'text-muted-foreground h-8 px-2.5 text-[0.6875rem] font-normal tracking-[0.07em] uppercase',
		signHead: 'w-8 px-0',
		category: 'w-[22%] @max-[26rem]:hidden',
		checkHead: 'w-11',
		footer: 'flex min-h-11 items-center justify-between gap-3 px-2 pt-2 pb-1',
		hint: 'text-muted-foreground text-xs',
	},
});

// Each row reads like a diff line: a sign in its tone, a tint, and, where rows can be chosen, a checkbox. The text
// stays the foreground on every tint, so every row reads at AA; the tone is the sign's and the tint's.
export const diffRowVariants = tv({
	slots: {
		row: 'border-border border-t transition-colors duration-(--duration-fast) motion-reduce:transition-none',
		sign: 'text-center font-mono text-sm',
		label: 'truncate px-2.5 py-2 font-mono text-xs',
		category: 'px-2.5 py-2 @max-[26rem]:hidden',
		detail: 'truncate px-2.5 py-2 font-mono text-xs',
		before: 'text-muted-foreground line-through',
		check: 'pr-2.5 text-right',
	},
	variants: {
		change: {
			removed: {
				row: 'bg-destructive/8',
				sign: 'text-destructive-ink',
				label: 'line-through decoration-destructive',
			},
			added: { row: 'bg-success/10', sign: 'text-foreground' },
			changed: { row: 'bg-warning/12', sign: 'text-foreground' },
		},
		included: {
			true: {},
			false: {
				row: 'bg-transparent',
				label: 'text-muted-foreground',
				detail: 'text-muted-foreground',
			},
		},
		selectable: {
			true: { row: 'hover:bg-accent cursor-pointer' },
			false: {},
		},
	},
	defaultVariants: { change: 'added', included: true, selectable: false },
});
