<script lang="ts" module>
	/** A ready colour: `#rrggbb`, and what it is called where its hex says too little ("letter"). */
	export type Swatch = { value: string; label?: string };

	/** The browser's own picker of a colour off the screen: Chrome and Edge have one, and the types of the DOM do not. */
	type EyeDropperMaker = new () => { open(): Promise<{ sRGBHex: string }> };
</script>

<script lang="ts">
	// Adapted from Baby UI's `color-picker` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in
	// this package). A colour chosen by eye: ready ones to press, an area of saturation and brightness over a track of
	// hues, the hex to type or paste, and a drop of any colour on the screen where the browser offers it. With `alpha`,
	// a track of opacity too. It applies as it moves.
	import Pipette from '@lucide/svelte/icons/pipette';
	import { cn } from '../../utils/index.js';
	import { Button } from '../button/index.js';
	import { Input } from '../input/index.js';
	import { Slider } from '../slider/index.js';
	import { type Hsv, hexToHsv, hsvToHex, parseHex } from './hsv.js';

	let {
		value = $bindable('#000000'),
		alpha = $bindable(),
		swatches = [],
		label,
		onValueChange,
		onAlphaChange,
		class: className,
	}: {
		/** The colour, `#rrggbb`; empty where there is no one colour yet, or no one colour for all it is of. Bindable. */
		value?: string;
		/** The opacity, 0 to 1. Bindable; without one the panel has no opacity. */
		alpha?: number;
		swatches?: readonly Swatch[];
		/** What the colour is of: the panel's accessible name. */
		label: string;
		/** Called with a colour newly chosen, at every step of a drag. */
		onValueChange?: (value: string) => void;
		/** Called with an opacity newly chosen, at every step of a drag. */
		onAlphaChange?: (alpha: number) => void;
		class?: string;
	} = $props();

	const uid = $props.id();
	/** Where the area and the hue start while no one colour is given: a full one, so a hue chosen is that hue. */
	const FULL: Hsv = { h: 0, s: 100, v: 100 };

	const given = $derived(parseHex(value));
	/** The last colour chosen here by its hue, saturation and brightness, and the hex it gave. */
	let chosen = $state.raw<(Hsv & { hex: string }) | null>(null);
	/** The colour's hue, saturation and brightness: as chosen while the colour is still that one, since the hex of a grey
	 *  holds no hue and black's neither hue nor saturation; else read from the hex. */
	const hsv = $derived(
		chosen !== null && chosen.hex === given ? chosen : (hexToHsv(given ?? '') ?? FULL),
	);

	/** The ready colours, each offered once: two things of one colour are one colour to choose, named by both. */
	const ready = $derived.by(() => {
		const names = new Map<string, string[]>();
		for (const swatch of swatches) {
			const colour = parseHex(swatch.value);
			if (colour === null) continue;
			const held = names.get(colour) ?? [];
			names.set(colour, swatch.label ? [...held, swatch.label] : held);
		}
		return [...names].map(([colour, of]) => ({ colour, name: of.join(', ') || colour }));
	});

	/** What is being typed into the hex field; null while it shows the colour. */
	let draft = $state<string | null>(null);

	function apply(next: string): void {
		if (next === given) return;
		value = next;
		onValueChange?.(next);
	}

	function choose(change: Partial<Hsv>): void {
		const { h, s, v } = { ...hsv, ...change };
		const next = { h, s: Math.min(100, Math.max(0, s)), v: Math.min(100, Math.max(0, v)) };
		draft = null;
		chosen = { ...next, hex: hsvToHex(next) };
		apply(chosen.hex);
	}

	function chooseAt(event: PointerEvent & { currentTarget: HTMLElement }): void {
		const box = event.currentTarget.getBoundingClientRect();
		choose({
			s: ((event.clientX - box.left) / box.width) * 100,
			v: (1 - (event.clientY - box.top) / box.height) * 100,
		});
	}

	function onAreaKey(event: KeyboardEvent): void {
		const step = event.shiftKey ? 10 : 1;
		if (event.key === 'ArrowLeft') choose({ s: hsv.s - step });
		else if (event.key === 'ArrowRight') choose({ s: hsv.s + step });
		else if (event.key === 'ArrowDown') choose({ v: hsv.v - step });
		else if (event.key === 'ArrowUp') choose({ v: hsv.v + step });
		else return;
		event.preventDefault();
	}

	function type(text: string): void {
		draft = text;
		// Three digits may be the start of six, so they wait until the field is left.
		const whole = text.trim().replace(/^#/, '').length === 6 ? parseHex(text) : null;
		if (whole !== null) apply(whole);
	}

	function settle(): void {
		if (draft === null) return;
		const typed = parseHex(draft);
		draft = null;
		if (typed !== null) apply(typed);
	}

	const Dropper = (globalThis as { EyeDropper?: EyeDropperMaker }).EyeDropper;
	async function drop(from: EyeDropperMaker): Promise<void> {
		// Escape ends it with nothing picked, which it tells by refusing.
		const picked = await new from().open().catch(() => null);
		const dropped = picked && parseHex(picked.sRGBHex);
		if (dropped) apply(dropped);
	}
</script>

<div role="group" aria-label={label} data-slot="color-panel" class={cn('grid gap-3', className)}>
	{#if ready.length > 0}
		<!-- A radio lies under each, so the arrows move between them as they do in any set of radios. -->
		<fieldset class="flex flex-wrap gap-1.5" aria-label="Ready colours">
			{#each ready as { colour, name } (colour)}
				<label class="relative block size-6 cursor-pointer" title={name}>
					<input
						type="radio"
						name="{uid}-swatch"
						class="peer sr-only"
						aria-label={name}
						checked={colour === given}
						onchange={() => apply(colour)}
					/>
					<span
						aria-hidden="true"
						style:background-color={colour}
						class="peer-checked:ring-foreground peer-focus-visible:ring-ring ring-offset-popover block size-full rounded-sm shadow-[inset_0_0_0_1px_var(--border-strong)] transition-shadow duration-(--duration-fast) peer-checked:ring-2 peer-checked:ring-offset-2 peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2"
					></span>
				</label>
			{/each}
		</fieldset>
	{/if}

	<div
		role="slider"
		tabindex="0"
		aria-label="Saturation and brightness"
		aria-roledescription="Two-way slider"
		aria-valuemin={0}
		aria-valuemax={100}
		aria-valuenow={Math.round(hsv.s)}
		aria-valuetext={given === null
			? 'No one colour'
			: `Saturation ${Math.round(hsv.s)}%, brightness ${Math.round(hsv.v)}%`}
		data-slot="color-panel-area"
		class="focus-visible:ring-ring focus-visible:ring-offset-background relative h-32 w-full cursor-crosshair touch-none rounded-md outline-none focus-visible:ring-2 focus-visible:ring-offset-1"
		style:background="linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff,
		hsl({hsv.h} 100% 50%))"
		onpointerdown={(event) => {
			event.currentTarget.setPointerCapture(event.pointerId);
			chooseAt(event);
		}}
		onpointermove={(event) => {
			if (event.currentTarget.hasPointerCapture(event.pointerId)) chooseAt(event);
		}}
		onkeydown={onAreaKey}
	>
		{#if given !== null}
			<span
				aria-hidden="true"
				class="pointer-events-none absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgb(0_0_0/0.5)]"
				style:left="{hsv.s}%"
				style:top="{100 - hsv.v}%"
				style:background-color={given}
			></span>
		{/if}
	</div>

	<Slider
		aria-label="Hue"
		aria-valuetext="{Math.round(hsv.h)}°"
		max={360}
		bind:value={() => Math.round(hsv.h), (h) => choose({ h })}
		trackClass="h-2.5"
	>
		{#snippet track()}
			<span
				class="absolute inset-0"
				style:background="linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)"
			></span>
		{/snippet}
	</Slider>

	{#if alpha !== undefined}
		<div class="grid gap-1.5">
			<div class="flex justify-between text-xs">
				<span>Opacity</span>
				<span class="text-muted-foreground tabular-nums">{Math.round(alpha * 100)}%</span>
			</div>
			<Slider
				aria-label="Opacity"
				aria-valuetext="{Math.round(alpha * 100)}%"
				bind:value={
					() => Math.round((alpha ?? 1) * 100),
					(percent) => {
						alpha = percent / 100;
						onAlphaChange?.(alpha);
					}
				}
			/>
		</div>
	{/if}

	<div class="flex items-center gap-2">
		<span
			aria-hidden="true"
			class="size-7 shrink-0 rounded-sm shadow-[inset_0_0_0_1px_var(--border-strong)]"
			style:background-color={given}
		></span>
		<Input
			size="sm"
			aria-label="Hex"
			class="font-mono"
			spellcheck={false}
			autocomplete="off"
			value={draft ?? given ?? ''}
			aria-invalid={(draft !== null && parseHex(draft) === null) || undefined}
			oninput={(event) => type(event.currentTarget.value)}
			onblur={settle}
			onkeydown={(event) => {
				if (event.key === 'Enter') settle();
			}}
		/>
		{#if Dropper}
			<Button
				variant="ghost"
				size="icon-sm"
				aria-label="Take a colour from the screen"
				title="Take a colour from the screen"
				onclick={() => void drop(Dropper)}
			>
				<Pipette />
			</Button>
		{/if}
	</div>
</div>
