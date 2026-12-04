<script lang="ts">
	// Two calendar dates as one field: each end typed in its segments (arrows step a segment, digits fill it, Backspace
	// empties it) or picked from a calendar the button beside them opens (arrows move a day, PageUp and PageDown a month,
	// Enter or Space picks, Escape closes). Bits UI's date-range picker owns the keys, the focus and the ARIA; this is
	// its look and an ISO-string edge (`range.ts`), so an app holds the range as it holds any form value. Either end may
	// stand alone (a range "since" or "until"), and the clear button empties both.
	import { DateRangePicker } from 'bits-ui';
	import CalendarDays from '@lucide/svelte/icons/calendar-days';
	import ChevronLeft from '@lucide/svelte/icons/chevron-left';
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import X from '@lucide/svelte/icons/x';
	import type { DateValue } from '@internationalized/date';
	import { tick } from 'svelte';
	import { cn } from '../../utils/cn.js';
	import { type IsoDateRange, parseIsoDate, toIsoDate } from './range.js';

	let {
		start = $bindable(null),
		end = $bindable(null),
		onValueChange,
		open = $bindable(false),
		label,
		hideLabel = false,
		clearLabel = 'Clear dates',
		openLabel = 'Open calendar',
		min,
		max,
		locale = 'en-GB',
		weekStartsOn = 1,
		disabled = false,
		class: className,
	}: {
		/** The first day, as an ISO date (`2026-12-04`); `null` for none. Bindable. */
		start?: string | null;
		/** The last day, as an ISO date; `null` for none. Bindable. */
		end?: string | null;
		/** Called with both ends whenever either changes, cleared included. */
		onValueChange?: (range: IsoDateRange) => void;
		/** Whether the calendar is open; bindable. */
		open?: boolean;
		/** What the dates are, e.g. "Created": the field's name, and its label on screen unless `hideLabel`. */
		label: string;
		/** Keep the label for assistive tech only, where the field's place already says what it is. */
		hideLabel?: boolean;
		clearLabel?: string;
		openLabel?: string;
		/** The earliest and latest day that can be picked, as ISO dates. */
		min?: string;
		max?: string;
		/** Orders the segments and names the months and weekdays. */
		locale?: string;
		/** The first column of the calendar: 0 is Sunday, 1 Monday. */
		weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
		disabled?: boolean;
		class?: string;
	} = $props();

	const value = $derived({ start: parseIsoDate(start), end: parseIsoDate(end) });
	const empty = $derived(start === null && end === null);

	/** Each end is taken as it changes, so one end alone is a range too; Bits UI commits its `value` only when both
	 *  are there. */
	function set(next: IsoDateRange): void {
		if (next.start === start && next.end === end) return;
		start = next.start;
		end = next.end;
		onValueChange?.(next);
	}
	const setStart = (date: DateValue | undefined) => set({ start: toIsoDate(date), end });
	const setEnd = (date: DateValue | undefined) => set({ start, end: toIsoDate(date) });
	let field = $state<HTMLElement | null>(null);

	/** Empties both ends. The clear button goes with the value, so the keyboard moves to the first segment, where the
	 *  next date is typed, rather than falling to the page. */
	async function clear(): Promise<void> {
		set({ start: null, end: null });
		await tick();
		field
			?.querySelector<HTMLElement>(
				'[data-slot="date-range-picker-start"] [data-segment]:not([data-segment="literal"])',
			)
			?.focus();
	}

	const segment =
		'focus-visible:bg-secondary focus-visible:text-secondary-foreground aria-[valuetext=Empty]:text-muted-foreground data-[segment=literal]:text-muted-foreground rounded-none px-px tabular-nums outline-none';
	const iconButton =
		'text-muted-foreground hover:text-foreground hover:bg-accent focus-visible:ring-ring focus-visible:ring-offset-background inline-flex size-7 shrink-0 items-center justify-center rounded-none transition-colors duration-(--duration-fast) outline-none focus-visible:ring-2 focus-visible:ring-offset-1 disabled:pointer-events-none [&_svg]:size-4';
</script>

<DateRangePicker.Root
	bind:open
	{value}
	onStartValueChange={setStart}
	onEndValueChange={setEnd}
	minValue={parseIsoDate(min)}
	maxValue={parseIsoDate(max)}
	{locale}
	{weekStartsOn}
	{disabled}
	fixedWeeks
	calendarLabel={label}
>
	<div data-slot="date-range-picker" class={cn('flex flex-col gap-1', className)}>
		<DateRangePicker.Label
			class={hideLabel ? 'sr-only' : 'text-muted-foreground text-xs tracking-[0.07em] uppercase'}
			>{label}</DateRangePicker.Label
		>
		<div
			bind:this={field}
			data-slot="date-range-picker-field"
			class="bg-input border-field-line hover:bg-accent/60 focus-within:border-primary focus-within:shadow-[inset_0_-1px_0_0_var(--primary)] has-data-invalid:border-destructive flex h-8 w-fit items-center gap-1 rounded-none border-0 border-b pr-0.5 pl-2.5 text-sm transition-[background-color,border-color,box-shadow] duration-(--duration-fast) has-data-disabled:cursor-not-allowed has-data-disabled:bg-muted has-data-disabled:text-muted-foreground"
		>
			{#each ['start', 'end'] as const as type (type)}
				{#if type === 'end'}
					<span aria-hidden="true" class="text-muted-foreground px-1">–</span>
				{/if}
				<DateRangePicker.Input
					{type}
					data-slot="date-range-picker-{type}"
					class="flex items-center"
				>
					{#snippet children({ segments })}
						{#each segments as { part, value: text }, i (`${part}-${i}`)}
							<DateRangePicker.Segment {part} class={segment}>{text}</DateRangePicker.Segment>
						{/each}
					{/snippet}
				</DateRangePicker.Input>
			{/each}
			{#if !empty && !disabled}
				<button
					type="button"
					data-slot="date-range-picker-clear"
					class={cn(iconButton, 'ml-1')}
					aria-label={clearLabel}
					onclick={clear}
				>
					<X aria-hidden="true" />
				</button>
			{/if}
			<DateRangePicker.Trigger
				data-slot="date-range-picker-trigger"
				class={cn(iconButton, empty || disabled ? 'ml-1' : '')}
				aria-label={openLabel}
			>
				<CalendarDays aria-hidden="true" />
			</DateRangePicker.Trigger>
		</div>
	</div>
	<DateRangePicker.Content
		sideOffset={4}
		align="start"
		data-slot="date-range-picker-content"
		class="bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 shadow-float z-50 rounded-none p-3 duration-(--duration-fast) outline-none"
	>
		<DateRangePicker.Calendar>
			{#snippet children({ months, weekdays })}
				<!-- A <div>, not the <header> Bits UI renders: a header inside the floating calendar would be a banner
				     landmark that is not the page's. -->
				<DateRangePicker.Header>
					{#snippet child({ props })}
						<div {...props} class="flex items-center justify-between pb-2">
							<DateRangePicker.PrevButton class={iconButton}>
								<ChevronLeft aria-hidden="true" />
							</DateRangePicker.PrevButton>
							<DateRangePicker.Heading class="text-sm" />
							<DateRangePicker.NextButton class={iconButton}>
								<ChevronRight aria-hidden="true" />
							</DateRangePicker.NextButton>
						</div>
					{/snippet}
				</DateRangePicker.Header>
				{#each months as month (month.value.toString())}
					<DateRangePicker.Grid class="border-collapse select-none">
						<DateRangePicker.GridHead>
							<DateRangePicker.GridRow class="flex">
								{#each weekdays as day, i (`${day}-${i}`)}
									<DateRangePicker.HeadCell
										class="text-muted-foreground w-8 pb-1 text-[0.6875rem] tracking-[0.07em] uppercase"
										>{day.slice(0, 2)}</DateRangePicker.HeadCell
									>
								{/each}
							</DateRangePicker.GridRow>
						</DateRangePicker.GridHead>
						<DateRangePicker.GridBody>
							{#each month.weeks as week, w (w)}
								<DateRangePicker.GridRow class="flex">
									{#each week as date (date.toString())}
										<DateRangePicker.Cell {date} month={month.value} class="p-0">
											<DateRangePicker.Day
												class="text-foreground hover:bg-accent focus-visible:ring-ring data-highlighted:bg-secondary data-selected:bg-secondary data-selected:text-secondary-foreground data-selection-start:bg-primary data-selection-start:text-primary-foreground data-selection-end:bg-primary data-selection-end:text-primary-foreground data-today:shadow-[inset_0_-2px_0_0_var(--primary)] data-outside-month:text-muted-foreground data-disabled:text-muted-foreground data-disabled:pointer-events-none data-unavailable:line-through inline-flex size-8 items-center justify-center rounded-none text-sm tabular-nums transition-colors duration-(--duration-fast) outline-none focus-visible:ring-2 focus-visible:ring-inset data-outside-month:pointer-events-none"
											/>
										</DateRangePicker.Cell>
									{/each}
								</DateRangePicker.GridRow>
							{/each}
						</DateRangePicker.GridBody>
					</DateRangePicker.Grid>
				{/each}
			{/snippet}
		</DateRangePicker.Calendar>
	</DateRangePicker.Content>
</DateRangePicker.Root>
