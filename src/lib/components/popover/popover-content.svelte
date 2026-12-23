<script lang="ts">
	// While it is open the popover holds the focus, and closed it gives it back to its trigger, but for a press outside:
	// what was pressed has it then, or what the press gave it to, as a press anywhere else does.
	import { Popover as BitsPopover, type WithoutChild } from 'bits-ui';
	import type { Attachment } from 'svelte/attachments';
	import { on } from 'svelte/events';
	import { cn } from '../../utils/cn.js';

	let {
		class: className,
		ref = $bindable(null),
		sideOffset = 4,
		collisionPadding = 8,
		align = 'end',
		onInteractOutside,
		onCloseAutoFocus,
		children,
		...rest
	}: WithoutChild<BitsPopover.ContentProps> = $props();

	// What outside took the focus since the last press, before the popover took it back.
	let taken: HTMLElement | null = null;
	let closing = false;

	const watchFocus: Attachment<HTMLElement> = (content) => {
		const page = content.ownerDocument;
		const offPress = on(page, 'pointerdown', () => (taken = null), { capture: true });
		const offFocus = on(
			page,
			'focusin',
			({ target }) => {
				if (!content.contains(target as Node)) taken = target as HTMLElement;
			},
			{ capture: true },
		);
		return () => {
			offPress();
			offFocus();
		};
	};

	function interactOutside(event: PointerEvent): void {
		onInteractOutside?.(event);
		closing = !event.defaultPrevented;
	}

	function closeAutoFocus(event: Event): void {
		onCloseAutoFocus?.(event);
		const next = closing ? taken : null;
		closing = false;
		if (next === null || event.defaultPrevented) return;
		next.focus({ preventScroll: true });
		if (next.ownerDocument.activeElement === next) event.preventDefault();
	}
</script>

<BitsPopover.Portal>
	<BitsPopover.Content
		bind:ref
		{sideOffset}
		{collisionPadding}
		{align}
		onInteractOutside={interactOutside}
		onCloseAutoFocus={closeAutoFocus}
		class={cn(
			'bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 z-50 w-72 origin-[var(--bits-popover-content-transform-origin)] rounded-lg p-0 shadow-float outline-none',
			className,
		)}
		{@attach watchFocus}
		{...rest}
	>
		{@render children?.()}
	</BitsPopover.Content>
</BitsPopover.Portal>
