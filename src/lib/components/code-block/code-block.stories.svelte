<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import * as CodeBlock from './index.js';

	const { Story } = defineMeta({ title: 'Components/CodeBlock', tags: ['autodocs'] });
	const SNIPPET = `import lance\n\nds = lance.dataset("s3://bucket/table.lance")\nprint(ds.count_rows())\n`;
</script>

<Story name="With a header">
	<div class="w-[32rem]">
		<CodeBlock.Root>
			<CodeBlock.Header>
				<CodeBlock.Title>Python</CodeBlock.Title>
				<CodeBlock.Actions
					><CodeBlock.CopyButton value={SNIPPET} label="the Python snippet" /></CodeBlock.Actions
				>
			</CodeBlock.Header>
			<CodeBlock.Content code={SNIPPET} aria-label="Python snippet" />
		</CodeBlock.Root>
	</div>
</Story>

<Story name="Line numbers and wrap">
	<div class="w-80">
		<CodeBlock.Root>
			<CodeBlock.Content code={SNIPPET} lineNumbers wrap aria-label="Numbered snippet" />
		</CodeBlock.Root>
	</div>
</Story>

<Story name="A diff">
	<div class="w-[32rem]">
		<CodeBlock.Root>
			<CodeBlock.Content aria-label="A diff"
				><CodeBlock.Line>score: float</CodeBlock.Line><CodeBlock.Line variant="removed"
					>legacy_id: int32</CodeBlock.Line
				><CodeBlock.Line variant="added">caption: string</CodeBlock.Line><CodeBlock.Line
					variant="highlighted">id: int64</CodeBlock.Line
				></CodeBlock.Content
			>
		</CodeBlock.Root>
	</div>
</Story>

<Story name="Failed output">
	<div class="w-[32rem]">
		<CodeBlock.Root variant="destructive" size="sm">
			<CodeBlock.Header><CodeBlock.Title>Error</CodeBlock.Title></CodeBlock.Header>
			<CodeBlock.Content
				code="CommitConflict: version 7 already exists"
				aria-label="Error output"
			/>
		</CodeBlock.Root>
	</div>
</Story>
