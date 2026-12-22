<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { ArrowRight, Plus, X } from '@lucide/svelte';
	import Button from './button.svelte';

	const variants = [
		['default', 'Primary'],
		['secondary', 'Secondary'],
		['outline', 'Outline'],
		['ghost', 'Ghost'],
		['destructive', 'Destructive'],
		['link', 'Link'],
	] as const;
	const sizes = ['xs', 'sm', 'default', 'lg'] as const;
	const iconSizes = ['icon-xs', 'icon-sm', 'icon', 'icon-lg'] as const;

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

<Story name="Secondary" args={{ variant: 'secondary' }}>
	{#snippet template(args)}
		<Button {...args}>Secondary</Button>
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

<!-- A toggle, not pressed and pressed: the accent's tint says which, whatever the variant. -->
<Story name="Pressed, a toggle">
	{#snippet template(args)}
		<div class="flex flex-wrap items-center gap-2">
			{#each ['secondary', 'outline', 'ghost'] as const as variant (variant)}
				<Button {...args} {variant} aria-pressed="false">{variant}</Button>
				<Button {...args} {variant} aria-pressed="true">{variant}, pressed</Button>
			{/each}
		</div>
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
			{#each variants as [variant, label] (variant)}
				<Button {...args} {variant} disabled>{label}</Button>
			{/each}
			<Button {...args} href="#disabled" disabled>As a link</Button>
		</div>
	{/snippet}
</Story>

<!-- Every variant at every size, labels in sentence case at the text step (the compact xs at text-xs), beside body text,
     so a label that clips, wraps or pushes its control's height shows here. -->
<Story name="Every variant and size">
	{#snippet template(args)}
		<div class="flex flex-col gap-3">
			<p class="text-sm">
				Body text at the same step, for the hierarchy: a button reads by its fill and edge.
			</p>
			{#each sizes as size (size)}
				<div class="flex flex-wrap items-center gap-2">
					<span class="text-muted-foreground w-24 text-xs">{size}</span>
					{#each variants as [variant, label] (variant)}
						<Button {...args} {variant} {size}>{label} action</Button>
					{/each}
				</div>
			{/each}
			{#each sizes as size (size)}
				<div class="flex flex-wrap items-center gap-2">
					<span class="text-muted-foreground w-24 text-xs">{size}, icons</span>
					{#each variants as [variant, label] (variant)}
						<Button {...args} {variant} {size}><Plus data-icon="inline-start" />{label}</Button>
						<Button {...args} {variant} {size}>{label}<ArrowRight data-icon="inline-end" /></Button>
					{/each}
				</div>
			{/each}
			{#each iconSizes as size (size)}
				<div class="flex flex-wrap items-center gap-2">
					<span class="text-muted-foreground w-24 text-xs">{size}</span>
					{#each variants as [variant, label] (variant)}
						<Button {...args} {variant} {size} aria-label="{label}: close"><X /></Button>
					{/each}
				</div>
			{/each}
		</div>
	{/snippet}
</Story>
