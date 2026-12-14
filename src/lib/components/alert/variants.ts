import { type VariantProps, tv } from 'tailwind-variants';

// A flat tinted block with a 2px edge of its tone at the start: the tone is carried by the edge and the tint, the text
// stays the foreground, so every tone reads at AA in every theme. `sm` is one dense line inside a card or a cell.
export const alertVariants = tv({
	base: 'relative grid w-full grid-cols-[0_1fr] items-start gap-y-0.5 rounded-none text-foreground shadow-[inset_2px_0_0_0_var(--alert-tone)] has-[>svg]:grid-cols-[1rem_1fr] has-[>svg]:gap-x-2.5 [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-(--alert-tone)',
	variants: {
		variant: {
			info: 'bg-muted [--alert-tone:var(--primary)]',
			success: 'bg-success/12 [--alert-tone:var(--success)]',
			warning: 'bg-warning/16 [--alert-tone:var(--warning)]',
			destructive: 'bg-destructive/10 [--alert-tone:var(--destructive)]',
		},
		size: {
			default: 'px-4 py-3 text-sm',
			sm: 'px-3 py-1.5 text-[0.8125rem] has-[>svg]:gap-x-2 [&>svg]:size-3.5',
		},
	},
	defaultVariants: { variant: 'info', size: 'default' },
});

export type AlertVariant = NonNullable<VariantProps<typeof alertVariants>['variant']>;
export type AlertSize = NonNullable<VariantProps<typeof alertVariants>['size']>;

/** How an alert is announced, by the occasion and not by its tone: a state that stands on the page once a read
 *  lands (a list that could not be read, a page the reader may not see) is a `status`, read at a pause; the outcome of
 *  something the reader just did, a refusal above all, is an `alert`, read at once. */
export type AlertLive = 'polite' | 'assertive';
export const ALERT_ROLE: Record<AlertLive, 'alert' | 'status'> = {
	polite: 'status',
	assertive: 'alert',
};

/** Wraps an alert that can close: hiding folds its row shut and fades it, so what is below rises. */
export const alertCollapse = tv({
	slots: {
		root: 'grid grid-rows-[1fr] opacity-100 transition-[grid-template-rows,opacity] duration-(--duration-base) ease-(--ease-ui-out) data-[open=false]:grid-rows-[0fr] data-[open=false]:opacity-0 motion-reduce:transition-none',
		inner: 'min-h-0 overflow-hidden',
	},
});
