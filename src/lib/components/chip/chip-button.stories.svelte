<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import ChipButton from './chip-button.svelte';

	const { Story } = defineMeta({
		title: 'Components/ChipButton',
		component: ChipButton,
		tags: ['autodocs'],
		args: { label: 'figure 3', tone: 'neutral', selected: false, focusable: true },
		argTypes: {
			tone: { control: 'select', options: ['neutral', 'accent'] },
			selected: { control: 'boolean' },
			focusable: { control: 'boolean' },
			disabled: { control: 'boolean' },
		},
	});

	const LABELS = ['caption', 'figure 3', 'marginal note', 'stamp'];
</script>

<script lang="ts">
	let chosen = $state('figure 3');
</script>

<Story name="Neutral" />

<Story name="Accent" args={{ tone: 'accent' }} />

<Story name="Selected" args={{ selected: true }} />

<Story name="Disabled" args={{ disabled: true }} />

<!-- Every tone at rest and selected, side by side. -->
<Story name="Every tone and state">
	<div class="flex flex-wrap items-center gap-2">
		{#each ['neutral', 'accent'] as const as tone (tone)}
			<ChipButton label="{tone} at rest" {tone} />
			<ChipButton label="{tone} selected" {tone} selected />
		{/each}
		<ChipButton label="disabled" disabled />
	</div>
</Story>

<!-- A long label stops at the max width with an ellipsis; its accessible name is still the whole label. -->
<Story name="Truncated">
	<ChipButton
		label="a marginal note in a later hand, running across the whole lower margin of the page"
		class="max-w-40"
	/>
</Story>

<!-- The caller sets the height and the font size; the horizontal padding stays CHIP_PADDING_X. -->
<Story name="Sized by the caller">
	<div class="flex flex-wrap items-center gap-2">
		<ChipButton label="11px, 18px high" class="h-[18px] text-[11px]" />
		<ChipButton label="13px, 24px high" class="h-6 text-[13px]" tone="accent" />
		<ChipButton label="16px, 28px high" class="h-7 text-[16px]" selected />
	</div>
</Story>

<!-- Labels over a picture that select their item when pressed. They never take focus (`focusable={false}`): the
     keyboard reaches the items through the list beside the picture. -->
<Story name="Over a picture, pointer only">
	<div class="flex gap-4">
		<div class="relative h-48 w-80">
			<div aria-hidden="true" class="bg-block-2 absolute inset-0"></div>
			{#each LABELS as label, i (label)}
				<ChipButton
					{label}
					tone="accent"
					focusable={false}
					selected={chosen === label}
					class="absolute h-5 text-[12px]"
					style="left: {16 + i * 40}px; top: {20 + i * 36}px"
					onclick={() => (chosen = label)}
				/>
			{/each}
		</div>
		<ul class="flex flex-col gap-1 text-sm">
			{#each LABELS as label (label)}
				<li>
					<button
						type="button"
						class="focus-visible:ring-ring text-left outline-none focus-visible:ring-2"
						aria-current={chosen === label ? 'true' : undefined}
						onclick={() => (chosen = label)}>{label}</button
					>
				</li>
			{/each}
		</ul>
	</div>
</Story>
