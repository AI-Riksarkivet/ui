<script lang="ts">
	// The package's copy button, set in a code block's actions.
	import { CopyButton } from '../copy-button/index.js';

	let { value, label = 'code' }: { value: string; label?: string } = $props();
</script>

<CopyButton {value} {label} />
