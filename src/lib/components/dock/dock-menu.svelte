<script lang="ts">
	// Every panel of the dock, under the headings the app gives: an open one is brought in front, a closed one opened, and
	// one that cannot be opened is listed with why.
	import Check from '@lucide/svelte/icons/check';
	import Plus from '@lucide/svelte/icons/plus';
	import Button from '../button/button.svelte';
	import * as DropdownMenu from '../dropdown-menu/index.js';
	import type { DockPanel } from './types.js';

	let {
		panels,
		open,
		shown,
		onchoose,
	}: {
		panels: readonly DockPanel[];
		/** The panels that are open, and of them those in front. */
		open: ReadonlySet<string>;
		shown: ReadonlySet<string>;
		onchoose: (id: string) => void;
	} = $props();

	const uid = $props.id();

	const groups = $derived.by(() => {
		const all: { title: string | undefined; panels: DockPanel[] }[] = [];
		for (const panel of panels) {
			const last = all.at(-1);
			if (last !== undefined && last.title === panel.group) last.panels.push(panel);
			else all.push({ title: panel.group, panels: [panel] });
		}
		return all;
	});

	// The layout changes once the menu has finished closing: changed while it closes, the group holding the menu
	// re-renders under it, and its dismissible layer reads its state after the menu was destroyed.
	let chosen: string | null = null;
	function settle(isOpen: boolean): void {
		if (isOpen || chosen === null) return;
		const id = chosen;
		chosen = null;
		onchoose(id);
	}
</script>

<DropdownMenu.Root onOpenChangeComplete={settle}>
	<DropdownMenu.Trigger>
		{#snippet child({ props })}
			<Button
				{...props}
				variant="ghost"
				size="icon-xs"
				aria-label="Open a panel"
				title="Open a panel"
			>
				<Plus />
			</Button>
		{/snippet}
	</DropdownMenu.Trigger>
	<DropdownMenu.Content class="w-88" align="end">
		{#each groups as group (group.panels[0]!.id)}
			<DropdownMenu.Group aria-label={group.title ?? 'Panels'}>
				{#if group.title}<DropdownMenu.Label>{group.title}</DropdownMenu.Label>{/if}
				{#each group.panels as panel (panel.id)}
					{@const why = panel.unavailable ?? null}
					{@const Icon = panel.icon}
					<!-- Named for the panel alone, and described by how it stands and what it is for, or by why it cannot be
					     opened: such a one is reached by the arrows like the rest and does nothing when chosen. Its own element
					     (`child`), so `aria-disabled` is set after the menu's props and not under them. -->
					<DropdownMenu.Item
						class={['items-start', why !== null && 'cursor-not-allowed']}
						closeOnSelect={why === null}
						onSelect={(event) => {
							if (why === null) chosen = panel.id;
							else event.preventDefault();
						}}
					>
						{#snippet child({ props })}
							<div
								{...props}
								aria-label={panel.title}
								aria-disabled={why === null ? undefined : 'true'}
								aria-describedby="{why === null
									? `how-${uid}-${panel.id} `
									: ''}why-{uid}-{panel.id}"
							>
								{#if Icon}<Icon class="text-muted-foreground mt-0.5" />{/if}
								<span class="min-w-0 flex-1">
									<span class="flex items-center gap-2">
										<span class={[why !== null && 'text-muted-foreground']}>{panel.title}</span>
										<span
											id="how-{uid}-{panel.id}"
											class="text-muted-foreground ms-auto flex items-center gap-1 text-xs"
										>
											{#if why !== null}
												Not available
											{:else if panel.note}
												{panel.note}
											{:else if open.has(panel.id)}
												<Check class="size-3!" />{shown.has(panel.id) ? 'shown' : 'open'}
											{/if}
										</span>
									</span>
									<span
										id="why-{uid}-{panel.id}"
										class="text-muted-foreground block text-xs first-letter:uppercase"
										>{why ?? panel.about ?? ''}</span
									>
								</span>
							</div>
						{/snippet}
					</DropdownMenu.Item>
				{/each}
			</DropdownMenu.Group>
		{/each}
	</DropdownMenu.Content>
</DropdownMenu.Root>
