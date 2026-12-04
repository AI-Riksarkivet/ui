<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Button from './button.svelte';

	const { Story } = defineMeta({
		title: 'Components/Button',
		component: Button,
		tags: ['autodocs'],
		args: { variant: 'default', size: 'default' },
		argTypes: {
			variant: {
				control: 'select',
				options: ['default', 'secondary', 'destructive', 'outline', 'ghost', 'link'],
			},
			size: {
				control: 'select',
				options: ['default', 'xs', 'sm', 'lg', 'icon', 'icon-xs', 'icon-sm', 'icon-lg'],
			},
			disabled: { control: 'boolean' },
		},
	});
</script>

<Story name="Default">
	{#snippet template(args)}
		<Button {...args}>Button</Button>
	{/snippet}
</Story>

<Story name="Outline" args={{ variant: 'outline' }}>
	{#snippet template(args)}
		<Button {...args}>Outline</Button>
	{/snippet}
</Story>

<Story name="Destructive" args={{ variant: 'destructive' }}>
	{#snippet template(args)}
		<Button {...args}>Destructive</Button>
	{/snippet}
</Story>

<Story name="Ghost" args={{ variant: 'ghost' }}>
	{#snippet template(args)}
		<Button {...args}>Ghost</Button>
	{/snippet}
</Story>

<Story name="Large" args={{ size: 'lg' }}>
	{#snippet template(args)}
		<Button {...args}>Large</Button>
	{/snippet}
</Story>

<Story name="Disabled" args={{ disabled: true }}>
	{#snippet template(args)}
		<Button {...args}>Disabled</Button>
	{/snippet}
</Story>

<!-- Every variant disabled: a quiet band with muted text, readable in every theme and mode, and no hover. -->
<Story name="Disabled, every variant">
	{#snippet template(args)}
		<div class="flex flex-wrap items-center gap-2">
			{#each ['default', 'secondary', 'outline', 'ghost', 'destructive', 'link'] as const as variant (variant)}
				<Button {...args} {variant} disabled>{variant}</Button>
			{/each}
			<Button {...args} href="#disabled" disabled>As a link</Button>
		</div>
	{/snippet}
</Story>
