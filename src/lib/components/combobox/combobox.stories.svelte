<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { Check } from '@lucide/svelte';
	import { Button } from '../button/index.js';
	import * as Combobox from './index.js';

	const { Story } = defineMeta({ title: 'Components/Combobox', tags: ['autodocs'] });

	const FRUITS = ['Apple', 'Banana', 'Blueberry', 'Cherry', 'Grape', 'Pear'];
	const PEOPLE = [
		{ key: 'idp~ada', name: 'Ada Lovelace' },
		{ key: 'idp~alan', name: 'Alan Turing' },
		{ key: 'idp~grace', name: 'Grace Hopper' },
	];
</script>

<script lang="ts">
	let fruit = $state('');
	let fruitOpen = $state(false);

	// A search of the caller's own: the rows are what it answered, and a typed key is offered as itself.
	let person = $state('');
	let personOpen = $state(false);
	let term = $state('');
	const found = $derived(
		term.trim().length < 2
			? []
			: PEOPLE.filter((p) =>
					`${p.name} ${p.key}`.toLowerCase().includes(term.trim().toLowerCase()),
				),
	);

	function pickFruit(value: string): void {
		fruit = value;
		fruitOpen = false;
	}

	function pickPerson(key: string): void {
		person = key;
		personOpen = false;
		term = '';
	}
</script>

{#snippet fruitRows()}
	<Combobox.Input placeholder="Search fruit…" />
	<Combobox.Empty>No fruit matches.</Combobox.Empty>
	<Combobox.List>
		{#each FRUITS as f (f)}
			<Combobox.Item value={f} onSelect={() => pickFruit(f)}>
				{f}
				{#if fruit === f}<Check class="ml-auto" />{/if}
			</Combobox.Item>
		{/each}
	</Combobox.List>
{/snippet}

<Story name="Default">
	<Combobox.Root bind:open={fruitOpen}>
		<Combobox.Trigger aria-label="Fruit" class="w-60">
			{fruit || 'Pick a fruit'}
		</Combobox.Trigger>
		<Combobox.Content>{@render fruitRows()}</Combobox.Content>
	</Combobox.Root>
</Story>

<Story name="Small">
	<Combobox.Root>
		<Combobox.Trigger aria-label="Fruit" size="sm" class="w-48">Pick a fruit</Combobox.Trigger>
		<Combobox.Content size="sm">{@render fruitRows()}</Combobox.Content>
	</Combobox.Root>
</Story>

<!-- The least of the fields' heights, a compact button's. -->
<Story name="Smallest, in a panel's toolbar">
	<div class="flex items-center gap-1.5">
		<Combobox.Root>
			<Combobox.Trigger aria-label="Fruit" size="xs" class="w-40">Pick a fruit</Combobox.Trigger>
			<Combobox.Content size="xs">{@render fruitRows()}</Combobox.Content>
		</Combobox.Root>
		<Button size="xs" variant="ghost">Refresh</Button>
	</div>
</Story>

<Story name="Disabled">
	<Combobox.Root>
		<Combobox.Trigger aria-label="Fruit" disabled class="w-60">Pick a fruit</Combobox.Trigger>
	</Combobox.Root>
</Story>

<!-- The caller searches (`shouldFilter={false}`) and offers what was typed as a row of its own, so a value no search
     finds can still be given. -->
<Story name="Searched by the caller">
	<Combobox.Root bind:open={personOpen}>
		<Combobox.Trigger aria-label="Person" class="w-72 font-mono">
			{person || 'Pick a person'}
		</Combobox.Trigger>
		<Combobox.Content
			shouldFilter={false}
			noun={{ one: 'person', other: 'people' }}
			label="Search people"
		>
			<Combobox.Input bind:value={term} placeholder="Name or key…" />
			{#if term.trim() === ''}
				<Combobox.Empty>Type a name, or paste a key.</Combobox.Empty>
			{/if}
			<Combobox.List>
				{#each found as p (p.key)}
					<Combobox.Item value={p.key} onSelect={() => pickPerson(p.key)}>
						{p.name}
						<span class="text-muted-foreground ml-auto font-mono text-xs">{p.key}</span>
					</Combobox.Item>
				{/each}
				{#if term.trim() !== ''}
					<Combobox.Item value={`use:${term.trim()}`} onSelect={() => pickPerson(term.trim())}>
						Use <span class="font-mono">{term.trim()}</span>
					</Combobox.Item>
				{/if}
			</Combobox.List>
		</Combobox.Content>
	</Combobox.Root>
</Story>

<Story name="Open" tags={['!autodocs']}>
	<Combobox.Root open>
		<Combobox.Trigger aria-label="Fruit" class="w-60">Pick a fruit</Combobox.Trigger>
		<Combobox.Content>{@render fruitRows()}</Combobox.Content>
	</Combobox.Root>
</Story>
