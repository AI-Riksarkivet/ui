<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import StatusMark from './status-mark.svelte';

	const { Story } = defineMeta({
		title: 'Components/StatusMark',
		component: StatusMark,
		tags: ['autodocs'],
		args: { tone: 'success', size: 'md', label: 'Kept' },
		argTypes: {
			tone: {
				control: 'select',
				options: ['neutral', 'accent', 'success', 'warning', 'destructive'],
			},
			size: { control: 'select', options: ['sm', 'md', 'lg'] },
			label: { control: 'text' },
		},
	});

	const TONES = [
		['neutral', 'Draft'],
		['accent', 'Reviewed'],
		['success', 'Kept'],
		['warning', 'Proposed'],
		['destructive', 'Rejected'],
	] as const;
</script>

<Story name="Mark">
	{#snippet template(args)}
		<StatusMark {...args} />
	{/snippet}
</Story>

<Story name="Every tone and size">
	{#snippet template()}
		<div class="flex flex-col gap-2">
			{#each ['sm', 'md', 'lg'] as const as size (size)}
				<div class="flex items-center gap-3">
					{#each TONES as [tone, word] (tone)}
						<StatusMark {tone} {size} label={word} />
					{/each}
				</div>
			{/each}
		</div>
	{/snippet}
</Story>

<Story name="Decorative, the word beside it">
	{#snippet template()}
		<ul class="flex flex-col gap-1 text-sm">
			{#each TONES as [tone, word] (tone)}
				<li class="flex items-center gap-2"><StatusMark {tone} />{word}</li>
			{/each}
		</ul>
	{/snippet}
</Story>
