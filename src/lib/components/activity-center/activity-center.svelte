<script lang="ts" generics="Entry extends ActivityEntry">
	// The bell and its list: what a person did in the app and how each ended. The log is the app's.
	import Bell from '@lucide/svelte/icons/bell';
	import CircleCheck from '@lucide/svelte/icons/circle-check';
	import CircleHelp from '@lucide/svelte/icons/circle-help';
	import CircleX from '@lucide/svelte/icons/circle-x';
	import type { ClassValue } from 'clsx';
	import type { Snippet } from 'svelte';
	import { cn } from '../../utils/cn.js';
	import { formatZoned } from '../../utils/timestamp.js';
	import Button from '../button/button.svelte';
	import * as Empty from '../empty/index.js';
	import * as Popover from '../popover/index.js';
	import { byDay, clockTime, OUTCOME_WORDS, type ActivityEntry } from './activity.js';

	let {
		entries,
		unread = 0,
		onopen,
		onclear,
		description,
		emptyText = 'Nothing yet. What you change here is listed with its outcome.',
		about,
		clock = Date.now,
		class: className,
	}: {
		/** Newest first. */
		entries: readonly Entry[];
		/** How many were added since the list was last opened. */
		unread?: number;
		/** The list was opened: every entry counts as seen. */
		onopen?: () => void;
		/** Empties the log; without it, there is no Clear. */
		onclear?: () => void;
		/** Whose entries these are, or since when, beside the heading. */
		description?: string;
		/** Said where there is no entry. */
		emptyText?: string;
		/** Drawn under an entry's label: whom or what it was about. */
		about?: Snippet<[Entry]>;
		clock?: () => number;
		class?: ClassValue;
	} = $props();

	// Taken when the list opens, so that "Today" is right in a tab left open past midnight.
	let openedAt = $state(0);
	const days = $derived(byDay(entries, openedAt));
	const badge = $derived(unread > 99 ? '99+' : String(unread));
</script>

<Popover.Root
	onOpenChange={(open) => {
		if (!open) return;
		openedAt = clock();
		onopen?.();
	}}
>
	<Popover.Trigger>
		{#snippet child({ props })}
			<Button
				{...props}
				variant="ghost"
				size="icon"
				class={cn('relative rounded-full', className)}
				aria-label={unread > 0 ? `Activity, ${badge} new` : 'Activity'}
			>
				<Bell class="size-4" aria-hidden="true" />
				{#if unread > 0}
					<span
						data-slot="activity-center-count"
						class="bg-destructive text-destructive-foreground absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[0.625rem] leading-none tabular-nums"
					>
						{badge}
					</span>
				{/if}
			</Button>
		{/snippet}
	</Popover.Trigger>
	<!-- Bits UI sets `aria-haspopup="dialog"` on the trigger but no role on the content. -->
	<Popover.Content
		class="w-96 max-w-[calc(100vw-2rem)] p-0"
		align="end"
		role="dialog"
		aria-label="Activity"
	>
		<div
			class="border-border/60 flex items-center gap-2 border-b px-3 py-2"
			data-slot="activity-center-header"
		>
			<p class="text-sm font-medium">Activity</p>
			{#if description}<span class="text-muted-foreground text-xs">{description}</span>{/if}
			{#if onclear}
				<Button
					variant="ghost"
					size="xs"
					class="ms-auto"
					disabled={entries.length === 0}
					onclick={() => onclear()}
				>
					Clear
				</Button>
			{/if}
		</div>
		<div class="max-h-[60svh] overflow-y-auto" data-slot="activity-center-list">
			{#if entries.length === 0}
				<Empty.Root size="sm" align="start" class="flex-none px-3">
					<Empty.Description class="group-data-[size=sm]/empty:text-sm">
						{emptyText}
					</Empty.Description>
				</Empty.Root>
			{:else}
				{#each days as day (day.key)}
					<section aria-label={day.heading}>
						<h3 class="text-muted-foreground bg-muted/40 px-3 py-1 text-xs">{day.heading}</h3>
						<ul class="divide-border/60 divide-y">
							{#each day.entries as entry (entry.id)}
								<li class="flex items-start gap-2.5 px-3 py-2.5" data-slot="activity-center-entry">
									{#if entry.outcome === 'succeeded'}
										<CircleCheck class="text-success mt-0.5 size-4 shrink-0" aria-hidden="true" />
									{:else if entry.outcome === 'unconfirmed'}
										<CircleHelp class="text-warning mt-0.5 size-4 shrink-0" aria-hidden="true" />
									{:else}
										<CircleX class="text-destructive mt-0.5 size-4 shrink-0" aria-hidden="true" />
									{/if}
									<div class="min-w-0 flex-1">
										<p class="text-sm font-medium break-words">{entry.label}</p>
										{@render about?.(entry)}
										<p class="text-muted-foreground text-xs">
											<time
												datetime={new Date(entry.at).toISOString()}
												title={formatZoned(entry.at)}
												class="whitespace-nowrap tabular-nums">{clockTime(entry.at)}</time
											>
										</p>
										<p
											class={[
												'text-xs',
												entry.outcome === 'succeeded' && 'text-success',
												entry.outcome === 'failed' && 'text-destructive-ink',
											]}
										>
											{entry.outcomeText ?? OUTCOME_WORDS[entry.outcome]}
										</p>
										{#if entry.outcome !== 'succeeded' && entry.detail}
											<p class="text-muted-foreground mt-0.5 text-xs break-words">{entry.detail}</p>
										{/if}
									</div>
								</li>
							{/each}
						</ul>
					</section>
				{/each}
			{/if}
		</div>
	</Popover.Content>
</Popover.Root>
