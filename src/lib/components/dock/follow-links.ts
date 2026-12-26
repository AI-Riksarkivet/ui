import type { Attachment } from 'svelte/attachments';

/**
 * Hands the page a link followed in a popped-out panel, whose window its router does not listen in: followed there, it
 * would load the app again in the panel's place. Heard on that window's document, where the dialogs and popovers a panel
 * opens stand, beside the panel and not in it. A link of another origin, one with a target of its own or a download, and
 * a click with a modifier key stay the browser's; so does every link of a panel in the page itself, which the router sees.
 */
export function followedByPage(follow: (href: string) => void): Attachment<HTMLElement> {
	return (node) => {
		const doc = node.ownerDocument;
		if (doc === document) return;
		const onClick = (event: MouseEvent): void => {
			if (event.defaultPrevented || event.button !== 0) return;
			if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
			// Another window's elements are no instances of this one's classes.
			const link = (event.target as Element).closest('a');
			if (link === null || link.target !== '' || link.hasAttribute('download')) return;
			if (link.origin !== location.origin) return;
			event.preventDefault();
			follow(link.href);
		};
		// Once a document: a popout window holds one panel.
		doc.addEventListener('click', onClick);
		return () => doc.removeEventListener('click', onClick);
	};
}
