// Adapted from Baby UI's `toggle-group` and its `lib/pill` (Apache-2.0; see THIRD_PARTY.md in this package).

/**
 * Keeps `indicator` over the chosen item of `root`: it follows the choice and every resize, and glides only once it was
 * placed, so the first paint never slides in from the corner.
 */
export function followChosen(root: HTMLElement, indicator: HTMLElement): () => void {
	let frame = 0;
	const place = (): void => {
		const chosen = root.querySelector<HTMLElement>('[data-state="on"]');
		if (!chosen) {
			indicator.style.opacity = '0';
			return;
		}
		Object.assign(indicator.style, {
			opacity: '',
			translate: `${chosen.offsetLeft}px ${chosen.offsetTop}px`,
			width: `${chosen.offsetWidth}px`,
			height: `${chosen.offsetHeight}px`,
		});
		frame = requestAnimationFrame(() => {
			indicator.dataset['ready'] = 'true';
		});
	};
	place();
	const choice = new MutationObserver(place);
	choice.observe(root, {
		subtree: true,
		childList: true,
		characterData: true,
		attributes: true,
		attributeFilter: ['data-state'],
	});
	const size = new ResizeObserver(place);
	size.observe(root);
	return () => {
		cancelAnimationFrame(frame);
		choice.disconnect();
		size.disconnect();
	};
}
