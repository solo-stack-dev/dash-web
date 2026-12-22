<!--
	@component
	The sprint on a canvas: demo run, race, falls, result. Loads the renderer (`#lib/sprint/view.ts`) when it comes near the
	viewport. Input: tap or click hops, a swipe or drag makes the other four moves; Space and the arrow keys do the same.
	While a race runs, the stage swallows touch scrolling. `autostart` begins with the race (the full screen dialog on phones).
-->
<script lang="ts" module>
	import { m as copy } from '#lib/paraglide/messages.js';
	import type { Action } from '#lib/sprint/sim.ts';

	export const cueLabel: Record<Action, () => string> = {
		hop: copy.sprint_cue_hop,
		leap: copy.sprint_cue_leap,
		slide: copy.sprint_cue_slide,
		dash: copy.sprint_cue_dash,
		brake: copy.sprint_cue_brake
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import poster from '#lib/assets/clips/mill.webp?w=960;1440&enhanced';
	import bronze from '#lib/assets/sprites/medal-bronze.webp?w=160;320&enhanced';
	import gold from '#lib/assets/sprites/medal-gold.webp?w=160;320&enhanced';
	import silver from '#lib/assets/sprites/medal-silver.webp?w=160;320&enhanced';
	import { motion } from '#lib/motion.svelte.ts';
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale } from '#lib/paraglide/runtime.js';
	import type { Mode, Result, Sprint } from '#lib/sprint/view.ts';
	import Gesture from './Gesture.svelte';
	import MotionToggle from './MotionToggle.svelte';

	let {
		autostart = false,
		suspended = false,
		cue = $bindable(null),
		onclose,
		children
	}: {
		autostart?: boolean;
		/** Another stage is open on top */
		suspended?: boolean;
		/** The move that is due now */
		cue?: Action | null;
		/** Close button and Escape. Without it, Escape returns to the demo run. */
		onclose?: () => void;
		/** Shown over the demo run */
		children?: Snippet;
	} = $props();

	const medals = { gold, silver, bronze };
	const headings = { gold: m.sprint_result_gold, silver: m.sprint_result_silver, bronze: m.sprint_result_bronze };
	const seconds = new Intl.NumberFormat(getLocale(), { minimumFractionDigits: 2, maximumFractionDigits: 2 });
	const SWIPE = 26;
	const KEYS: Record<string, Action> = {
		' ': 'hop',
		ArrowUp: 'leap',
		ArrowDown: 'slide',
		ArrowRight: 'dash',
		ArrowLeft: 'brake',
		w: 'leap',
		s: 'slide',
		d: 'dash',
		a: 'brake'
	};

	let stage: HTMLDivElement;
	let canvas: HTMLCanvasElement;
	let clock = $state<HTMLSpanElement>();
	let gap = $state<HTMLSpanElement>();
	let again = $state<HTMLButtonElement>();

	let sprint = $state.raw<Sprint>();
	let mode = $state<Mode>('demo');
	let result = $state.raw<Result>();
	let near = $state(false);
	let visible = $state(false);
	let wanted = false;

	const racing = $derived(mode === 'race' || mode === 'fallen');

	export async function start() {
		wanted = true;
		near = true;
		sprint?.race();
		stage.focus({ preventScroll: true });
		if (!onclose) stage.scrollIntoView({ block: 'end' });
	}

	const stop = () => {
		if (onclose) onclose();
		else sprint?.demo();
	};

	$effect(() => {
		// `near` loads the renderer ahead of time, `visible` runs the loop
		const loader = new IntersectionObserver(([entry]) => entry.isIntersecting && (near = true), { rootMargin: '600px 0px' });
		const player = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { threshold: 0.12 });
		loader.observe(stage);
		player.observe(stage);
		return () => {
			loader.disconnect();
			player.disconnect();
		};
	});

	$effect(() => {
		if (!near) return;
		let gone = false;
		let created: Sprint | undefined;
		const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
		void import('#lib/sprint/view.ts')
			.then(({ createSprint }) =>
				createSprint(
					canvas,
					{
						mode: (next, outcome) => {
							mode = next;
							result = outcome;
						},
						cue: (next) => (cue = next),
						clock: (time, behind) => {
							if (clock) clock.textContent = seconds.format(time);
							if (!gap) return;
							gap.textContent = `${behind > 0 ? '+' : '−'}${seconds.format(Math.abs(behind))}`;
							gap.dataset.lead = String(behind <= 0);
						}
					},
					calm
				)
			)
			.then((next) => {
				if (gone) return next.destroy();
				created = next;
				sprint = next;
				if (autostart || wanted) next.race();
			})
			// Offline or blocked: the poster stays
			.catch(() => {});
		return () => {
			gone = true;
			created?.destroy();
		};
	});

	$effect(() => {
		if (!sprint) return;
		const still = mode === 'demo' && (motion.paused || !visible || matchMedia('(prefers-reduced-motion: reduce)').matches);
		if (suspended || still) sprint.pause();
		else sprint.play();
	});

	$effect(() => {
		if (mode === 'result') again?.focus({ preventScroll: true });
	});

	// ------------------------------------------------------------------------------------------------------------- input

	const onkeydown = (event: KeyboardEvent) => {
		if (!racing || suspended) return;
		if (event.key === 'Escape' && !onclose) {
			sprint?.demo();
			return;
		}
		const action = KEYS[event.key.length === 1 ? event.key.toLowerCase() : event.key];
		if (!action || event.ctrlKey || event.metaKey || event.altKey) return;
		if (event.target instanceof HTMLButtonElement && event.key === ' ') return;
		event.preventDefault();
		if (!event.repeat) sprint?.act(action);
	};

	let touch: { id: number; x: number; y: number } | null = null;

	const onpointerdown = (event: PointerEvent) => {
		if (!racing || (event.target as Element).closest('button')) return;
		event.preventDefault();
		touch = { id: event.pointerId, x: event.clientX, y: event.clientY };
		stage.setPointerCapture(event.pointerId);
	};

	const onpointermove = (event: PointerEvent) => {
		if (touch?.id !== event.pointerId) return;
		const x = event.clientX - touch.x;
		const y = event.clientY - touch.y;
		if (Math.max(Math.abs(x), Math.abs(y)) < SWIPE) return;
		// The swipe counts as soon as its direction is clear, not when the finger lifts
		touch = null;
		sprint?.act(Math.abs(x) > Math.abs(y) ? (x > 0 ? 'dash' : 'brake') : y > 0 ? 'slide' : 'leap');
	};

	const onpointerup = (event: PointerEvent) => {
		if (touch?.id !== event.pointerId) return;
		touch = null;
		if (event.type === 'pointerup') sprint?.act('hop');
	};
</script>

<svelte:window {onkeydown} />

<!-- svelte-ignore a11y_no_noninteractive_tabindex (the stage takes the keyboard while racing) -->
<div
	bind:this={stage}
	class="stage"
	class:is-racing={racing}
	class:is-inline={!onclose}
	role="group"
	aria-label={m.sprint_label()}
	tabindex="-1"
	{onpointerdown}
	{onpointermove}
	{onpointerup}
	onpointercancel={onpointerup}
>
	<enhanced:img src={poster} alt="" sizes="100vw" loading="lazy" class="poster" />
	<canvas bind:this={canvas} class:is-ready={!!sprint} aria-hidden="true"></canvas>
	<div class="shade" aria-hidden="true"></div>

	{#if racing || mode === 'result'}
		<div class="hud" class:is-hidden={mode === 'result'}>
			<div class="clock font-display" aria-hidden="true">
				<span bind:this={clock}>{seconds.format(0)}</span>
				<span bind:this={gap} class="gap"></span>
			</div>
			<button type="button" class="close" aria-label={m.sprint_close()} onclick={stop}>
				<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round" /></svg>
			</button>
		</div>
	{/if}

	{#if cue && mode !== 'result'}
		{#key cue}
			<div class="cue" class:is-demo={mode === 'demo'} aria-hidden="true">
				<div class="cue-glyph"><Gesture action={cue} animated /></div>
				<p class="font-display">{cueLabel[cue]()}</p>
			</div>
		{/key}
	{/if}

	{#if mode === 'fallen'}
		<p class="fallen font-display" aria-hidden="true">{m.sprint_fall()}</p>
	{/if}

	<div aria-live="polite">
		{#if mode === 'result' && result}
			<div class="result">
				<enhanced:img src={medals[result.medal]} alt="" sizes="150px" class="medal" />
				<h3 class="text-gilded">{headings[result.medal]()}</h3>
				<dl>
					<div>
						<dt>{m.sprint_time()}</dt>
						<dd class="font-display">{seconds.format(result.seconds)}</dd>
					</div>
					<div class="is-ghost">
						<dt>{m.sprint_ghost()}</dt>
						<dd class="font-display">{seconds.format(result.ghost)}</dd>
					</div>
				</dl>
				<p class="text">{m.sprint_result_text()}</p>
				<button bind:this={again} type="button" class="btn-gold" onclick={() => start()}>{m.sprint_again()}</button>
			</div>
		{/if}
	</div>

	{#if mode === 'demo' && !autostart}
		{@render children?.()}
		<MotionToggle class="stage-toggle" />
	{/if}
</div>

<style>
	.stage {
		position: relative;
		width: 100%;
		height: 100%;
		overflow: hidden;
		background: #17110b;
		user-select: none;
		-webkit-user-select: none;
	}

	.stage:focus {
		outline: none;
	}

	.is-racing {
		cursor: pointer;
		touch-action: none;
	}

	.stage :global(.poster),
	.stage > :global(picture),
	canvas {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}

	.stage :global(.poster) {
		object-fit: cover;
		filter: brightness(0.6);
	}

	canvas {
		opacity: 0;
		transition: opacity 500ms ease;
	}

	canvas.is-ready {
		opacity: 1;
	}

	/* In the page the picture melts into the sections above and below; the controls on top of it do not */
	.is-inline {
		background: none;
	}

	.is-inline canvas,
	.is-inline .shade,
	.is-inline :global(.poster) {
		mask-image: linear-gradient(180deg, transparent, #000 9%, #000 86%, transparent);
	}

	.shade {
		position: absolute;
		inset: 0;
		background:
			radial-gradient(120% 90% at 50% 55%, transparent 55%, rgb(18 13 9 / 0.62)), linear-gradient(180deg, rgb(18 13 9 / 0.78), rgb(18 13 9 / 0.3) 26%, transparent 42%);
		pointer-events: none;
		transition: opacity 400ms ease;
	}

	.is-racing .shade {
		opacity: 0.55;
	}

	/* Clock and gap to the ghost */
	.hud {
		position: absolute;
		z-index: 1;
		inset: max(1rem, env(safe-area-inset-top)) max(1rem, env(safe-area-inset-right)) auto max(1rem, env(safe-area-inset-left));
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.hud.is-hidden .clock {
		visibility: hidden;
	}

	.clock {
		display: flex;
		align-items: baseline;
		gap: 0.7rem;
		padding: 0.4rem 1.1rem;
		border-radius: 1rem;
		background: rgb(18 13 9 / 0.72);
		box-shadow: 0 0 0 1px rgb(255 224 138 / 0.25);
		font-size: 1.75rem;
		font-variant-numeric: tabular-nums;
		color: var(--color-cream);
	}

	.gap {
		min-width: 4ch;
		font-size: 1.1rem;
		color: #ff9d7a;
	}

	.gap:global([data-lead='true']) {
		color: #a9e38a;
	}

	.close {
		display: grid;
		place-items: center;
		width: 3rem;
		height: 3rem;
		border-radius: 50%;
		background: rgb(18 13 9 / 0.72);
		box-shadow: 0 0 0 1px rgb(255 224 138 / 0.25);
		color: var(--color-cream);
		cursor: pointer;
	}

	.close svg {
		width: 1.4rem;
		height: 1.4rem;
	}

	/* The move that is due */
	.cue {
		position: absolute;
		top: 24%;
		left: 50%;
		display: flex;
		align-items: center;
		gap: 1rem;
		padding: 0.6rem 1.6rem 0.6rem 0.9rem;
		border-radius: 999px;
		background: rgb(18 13 9 / 0.8);
		box-shadow:
			0 0 0 2px rgb(246 196 83 / 0.75),
			0 18px 50px -10px rgb(240 167 58 / 0.55);
		color: var(--color-gold);
		translate: -50% 0;
		white-space: nowrap;
		pointer-events: none;
		animation: pop 220ms var(--ease-spring);
	}

	.cue p {
		font-size: clamp(1.6rem, 6vw, 2.6rem);
		line-height: 1;
		text-wrap: nowrap;
	}

	.cue-glyph {
		width: clamp(3rem, 10vw, 4.2rem);
		aspect-ratio: 1;
	}

	/* A phone in landscape: between the clock and the close button, off the track */
	@media (height < 30rem) {
		.cue {
			top: max(0.75rem, env(safe-area-inset-top));
			padding-block: 0.35rem;
		}

		.cue p {
			font-size: 1.6rem;
		}

		.cue-glyph {
			width: 2.6rem;
		}
	}

	.cue.is-demo {
		top: auto;
		bottom: 1.25rem;
		box-shadow: 0 0 0 1px rgb(246 196 83 / 0.45);
	}

	.cue.is-demo p {
		font-size: 1.4rem;
	}

	.cue.is-demo .cue-glyph {
		width: 2.4rem;
	}

	.fallen {
		position: absolute;
		inset: 34% 0 auto;
		text-align: center;
		font-size: clamp(2.4rem, 9vw, 4rem);
		color: var(--color-cream);
		text-shadow: 0 4px 0 rgb(18 13 9 / 0.8);
		pointer-events: none;
		animation: pop 220ms var(--ease-spring);
	}

	@keyframes pop {
		from {
			scale: 0.7;
			opacity: 0;
		}
	}

	/* Result */
	.result {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.9rem;
		padding: 4.5rem 1.25rem 1.5rem;
		overflow-y: auto;
		background: radial-gradient(90% 80% at 50% 45%, rgb(18 13 9 / 0.82), rgb(18 13 9 / 0.5));
		text-align: center;
		animation: fade 350ms ease;
	}

	@keyframes fade {
		from {
			opacity: 0;
		}
	}

	.result :global(.medal) {
		width: clamp(6rem, 20vh, 9.5rem);
		height: auto;
		filter: drop-shadow(0 14px 24px rgb(0 0 0 / 0.6));
		animation: pop 500ms var(--ease-spring);
	}

	.result h3 {
		font-size: clamp(2rem, 7vw, 3.25rem);
		line-height: 1.05;
	}

	dl {
		display: flex;
		gap: 2.5rem;
	}

	dt {
		font-weight: 800;
		color: var(--color-dust);
	}

	dd {
		font-size: 2rem;
		line-height: 1.1;
		font-variant-numeric: tabular-nums;
	}

	.is-ghost dd {
		color: var(--color-gold);
	}

	.text {
		max-width: 28rem;
		text-wrap: balance;
		color: var(--color-parchment);
	}

	@media (height < 30rem) {
		.result {
			display: grid;
			grid-template-columns: auto auto;
			align-content: center;
			justify-items: center;
			gap: 0.6rem 2.5rem;
			padding-block: 1rem;
		}

		.result :global(picture) {
			grid-row: 1 / span 4;
		}

		.result :global(.medal) {
			width: 9rem;
		}
	}

	.stage :global(.stage-toggle) {
		position: absolute;
		right: 1rem;
		bottom: 1rem;
	}
</style>
