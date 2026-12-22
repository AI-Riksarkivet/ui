import { tv } from 'tailwind-variants';

/**
 * A card's surface, for an element of the caller's own that is one: a link, a button, a list. `min-w-0` and
 * `max-w-full`: a card is almost always a flex or grid child, whose automatic minimum size is its content's min-content
 * width, so one wide child (a table, a long unbroken id, a code block) would widen the card past its column. Bounded
 * here, wide content owns its own scroll container instead of pushing the document sideways.
 */
export const cardVariants = tv({
	base: 'bg-card text-card-foreground max-w-full min-w-0 rounded-lg border',
	variants: {
		/** The whole card is what is pressed: it answers the pointer, shows the focus and cuts what it holds to its corners. */
		interactive: {
			true: 'hover:bg-accent hover:border-border-strong focus-visible:ring-ring focus-visible:ring-offset-background overflow-hidden transition-[background-color,border-color] duration-(--duration-fast) outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
		},
		/** The one that is open or chosen among its like. Its frame is outside it, so a picture it holds covers none of it. */
		selected: {
			true: 'bg-secondary border-primary ring-primary hover:bg-secondary hover:border-primary ring-1',
		},
	},
});
