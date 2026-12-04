<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import EveryAppearance from '../../../../.storybook/every-appearance.svelte';
	import DateRangePicker from './date-range-picker.svelte';

	const { Story } = defineMeta({
		title: 'Components/DateRangePicker',
		component: DateRangePicker,
		tags: ['autodocs'],
		args: { label: 'Created' },
		argTypes: {
			start: { control: 'text' },
			end: { control: 'text' },
			hideLabel: { control: 'boolean' },
			disabled: { control: 'boolean' },
			locale: { control: 'select', options: ['en-GB', 'en-US', 'sv-SE', 'de-DE'] },
		},
	});
</script>

<Story name="Empty" />

<Story name="A range" args={{ start: '2026-11-02', end: '2026-11-20' }} />

<Story name="Since a day" args={{ start: '2026-11-02' }} />

<Story name="Until a day" args={{ end: '2026-11-20' }} />

<Story name="Bounded" args={{ start: '2026-11-10', min: '2026-11-05', max: '2026-11-25' }} />

<Story name="Label hidden" args={{ hideLabel: true, start: '2026-11-02', end: '2026-11-20' }} />

<Story name="Year first" args={{ locale: 'sv-SE', start: '2026-11-02', end: '2026-11-20' }} />

<!-- The calendar open on a range, with the days before the earliest and after the latest disabled: the grid's
     selected, in-range, today, outside-month and disabled days, in one view. -->
<Story
	name="Calendar open"
	args={{
		open: true,
		start: '2026-11-04',
		end: '2026-11-12',
		min: '2026-11-02',
		max: '2026-11-25',
	}}
/>

<Story name="Disabled" args={{ disabled: true, start: '2026-11-02', end: '2026-11-20' }} />

<Story name="Every theme and mode">
	{#snippet template(args)}
		<EveryAppearance>
			<div class="flex flex-wrap gap-4">
				<DateRangePicker {...args} label="Created" start="2026-11-02" end="2026-11-20" />
				<DateRangePicker {...args} label="Reviewed" />
				<DateRangePicker {...args} label="Closed" start="2026-11-02" end="2026-11-20" disabled />
			</div>
		</EveryAppearance>
	{/snippet}
</Story>
