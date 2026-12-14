/** The toast's look on sonner's unstyled markup, from the tokens: a floating panel (the popover surface and the one
 *  shadow), square, the type's tone on its icon. A grid, so the order sonner emits its parts in does not matter. */
export const TOAST_CLASSES = {
	toast: [
		'group/toast pointer-events-auto relative grid w-[calc(100vw-2rem)] max-w-sm grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3',
		'has-[[data-icon]]:grid-cols-[auto_minmax(0,1fr)_auto]',
		'rounded-none bg-popover p-3 text-popover-foreground shadow-float font-sans',
		'[&[data-type=success]_[data-icon]]:text-success',
		'[&[data-type=error]_[data-icon]]:text-destructive-ink',
		'[&[data-type=warning]_[data-icon]]:text-warning',
		'[&[data-type=info]_[data-icon]]:text-primary',
		'[&[data-type=loading]_[data-icon]]:text-primary',
	].join(' '),
	// relative: sonner centres its loader absolutely inside whatever holds the icon.
	icon: 'relative col-start-1 row-start-1 inline-flex size-5 shrink-0 items-center justify-center text-muted-foreground [&_svg]:size-4',
	content: 'col-start-1 row-start-1 min-w-0 self-center group-has-[[data-icon]]/toast:col-start-2',
	title: 'text-foreground text-sm leading-5',
	description: 'text-muted-foreground mt-0.5 line-clamp-3 text-xs',
	actionButton:
		'col-start-1 row-start-2 mt-2 inline-flex h-7 items-center justify-self-start rounded-none bg-primary px-2.5 text-[0.6875rem] tracking-[0.07em] uppercase text-primary-foreground transition-colors duration-(--duration-fast) hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring outline-none group-has-[[data-icon]]/toast:col-start-2',
	cancelButton:
		'col-start-2 row-start-2 mt-2 inline-flex h-7 items-center justify-self-end rounded-none px-2.5 text-[0.6875rem] tracking-[0.07em] uppercase text-muted-foreground transition-colors duration-(--duration-fast) hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring outline-none group-has-[[data-icon]]/toast:col-start-3',
	closeButton:
		'col-start-2 row-start-1 inline-flex size-6 items-center justify-center rounded-none text-muted-foreground transition-colors duration-(--duration-fast) hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring outline-none group-has-[[data-icon]]/toast:col-start-3 [&_svg]:size-3.5',
	// The loader stays mounted after a promise settles, flagged hidden; hide it for real.
	loader: 'inline-flex data-[visible=false]:hidden',
};
