<!--
	@component
	"Try the chase right here": the playable sprint and, below it, the five moves. A demo run plays on the stage and lights up
	the move it is making. Starting the race plays in place on large screens and in a full screen dialog on phones, where a
	page around the stage would fight with the swipes.
-->
<script lang="ts">
	import beam from '#lib/assets/sprint/beam.webp?url';
	import brake from '#lib/assets/sprites/move-brake.webp?w=192;384&enhanced';
	import dash from '#lib/assets/sprites/move-dash.webp?w=192;384&enhanced';
	import hop from '#lib/assets/sprites/move-hop.webp?w=192;384&enhanced';
	import leap from '#lib/assets/sprites/move-leap.webp?w=192;384&enhanced';
	import slide from '#lib/assets/sprites/move-slide.webp?w=192;384&enhanced';
	import { m } from '#lib/paraglide/messages.js';
	import type { Action } from '#lib/sprint/sim.ts';
	import Gesture from './Gesture.svelte';
	import SprintStage from './SprintStage.svelte';

	const moves = [
		{ id: 'hop', image: hop, gesture: m.control_hop_gesture, text: m.control_hop_text },
		{ id: 'leap', image: leap, gesture: m.control_leap_gesture, text: m.control_leap_text },
		{ id: 'slide', image: slide, gesture: m.control_slide_gesture, text: m.control_slide_text },
		{ id: 'dash', image: dash, gesture: m.control_dash_gesture, text: m.control_dash_text },
		{ id: 'brake', image: brake, gesture: m.control_brake_gesture, text: m.control_brake_text }
	] as const;

	let stage: SprintStage;
	let dialog: HTMLDialogElement;
	let cue = $state<Action | null>(null);
	let open = $state(false);

	const start = () => {
		if (matchMedia('(width >= 64rem) and (hover: hover)').matches) {
			void stage.start();
			return;
		}
		open = true;
		dialog.showModal();
	};
</script>

<section id="sprint" class="sprint" aria-labelledby="sprint-heading">
	<div class="stage">
		<SprintStage bind:this={stage} bind:cue suspended={open}>
			<div class="invite">
				<h2 id="sprint-heading" class="text-gilded">{m.sprint_heading()}</h2>
				<p class="intro">{m.sprint_intro()}</p>
				<button type="button" class="btn-gold" onclick={start}>
					<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor" /></svg>
					{m.sprint_start()}
				</button>
				<p class="keys">{m.sprint_keys()}</p>
			</div>
		</SprintStage>
	</div>

	<div class="controls">
		<div class="container-page text-center">
			<h2 class="text-section leading-none sm:text-6xl">{m.home_controls_heading()}</h2>
			<p class="mx-auto mt-4 max-w-2xl text-lg text-parchment">{m.home_controls_intro()}</p>
		</div>
		<div class="strip" style:--beam="url({beam})">
			<ul class="moves container-page">
				{#each moves as move (move.id)}
					<li class="is-{move.id}" class:is-due={cue === move.id}>
						<div class="pose" aria-hidden="true">
							<enhanced:img src={move.image} alt="" sizes="(min-width: 1024px) 190px, 40vw" loading="lazy" />
						</div>
						<div class="label">
							<span class="glyph"><Gesture action={move.id} animated={cue === move.id} /></span>
							<div>
								<h3>{move.gesture()}</h3>
								<p>{move.text()}</p>
							</div>
						</div>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<dialog bind:this={dialog} aria-label={m.sprint_heading()} onclose={() => (open = false)}>
	{#if open}
		<SprintStage autostart onclose={() => dialog.close()} />
	{/if}
</dialog>

<style>
	.sprint {
		position: relative;
		background: var(--color-bark);
	}

	.stage {
		position: relative;
		height: clamp(34rem, 92svh, 56rem);
	}

	@media (width < 40rem) {
		.stage {
			height: clamp(36rem, 88svh, 46rem);
		}
	}

	.invite {
		position: absolute;
		inset: clamp(3.5rem, 11%, 6.5rem) 0 auto;
		display: grid;
		justify-items: center;
		padding-inline: 1rem;
		text-align: center;
	}

	h2.text-gilded {
		max-width: 16ch;
		font-size: clamp(2.5rem, 7.2vw, 5rem);
		line-height: 1;
	}

	@media (width >= 64rem) {
		h2.text-gilded {
			max-width: none;
		}
	}

	.intro {
		max-width: 36rem;
		margin-block: 1rem 1.4rem;
		font-size: 1.2rem;
		font-weight: 600;
		line-height: 1.5;
		text-wrap: balance;
		text-shadow: 0 1px 12px rgb(18 13 9 / 0.95);
	}

	.btn-gold svg {
		width: 1.35rem;
		height: 1.35rem;
	}

	.keys {
		display: none;
		margin-top: 1.4rem;
		font-weight: 700;
		color: var(--color-parchment);
		text-shadow: 0 1px 10px rgb(18 13 9 / 0.95);
	}

	@media (width >= 64rem) and (hover: hover) {
		.keys {
			display: block;
		}
	}

	/* Five moves along one beam: across the window on desktop, one piece per move on phones */
	.controls {
		--pose: 17rem;
		--beam-size: 1.75rem;
		/* The feet stand at 264 of the 288 px high poses */
		--feet: calc(var(--pose) * 0.6875);
		padding-block: 3.5rem 7rem;
		overflow-x: clip;
	}

	.strip {
		position: relative;
		margin-top: 1.5rem;
	}

	/* Evening light behind the dark squirrels */
	.strip::before {
		content: '';
		position: absolute;
		inset: -6rem 0 0;
		background: radial-gradient(50% 58% at 50% 42%, rgb(240 167 58 / 0.5), rgb(224 112 43 / 0.2) 48%, transparent 76%);
	}

	.moves {
		display: grid;
		gap: 1.5rem;
	}

	li,
	.strip {
		background: var(--beam) repeat-x 50% var(--feet) / auto var(--beam-size);
	}

	.strip {
		background-image: none;
	}

	.pose {
		position: relative;
		left: 50%;
		width: var(--pose);
		height: calc(var(--feet) + var(--beam-size));
		translate: -50% 0;
		filter: drop-shadow(0 14px 12px rgb(0 0 0 / 0.6));
		transition: transform 350ms var(--ease-spring);
		pointer-events: none;
	}

	.is-hop {
		--lift: -1.1rem;
	}

	.is-leap {
		--lift: -3rem;
	}

	.pose :global(img) {
		display: block;
		width: 100%;
		height: auto;
		translate: 0 var(--lift, 0);
	}

	.label {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 1rem;
		margin-top: 1.25rem;
	}

	.glyph {
		flex: none;
		width: 3.4rem;
		padding: 0.5rem;
		border-radius: 1.1rem;
		background: rgb(246 196 83 / 0.1);
		color: var(--color-gold);
		transition:
			background-color 200ms ease,
			color 200ms ease,
			box-shadow 200ms ease;
	}

	h3 {
		font-size: 1.7rem;
		line-height: 1.05;
		color: var(--color-gold);
	}

	.label p {
		max-width: 15rem;
		margin-top: 0.25rem;
		line-height: 1.4;
		color: var(--color-parchment);
	}

	/* Phones: a compact list, the squirrel on its piece of beam beside the words */
	@media (width < 64rem) {
		.controls {
			--pose: 10rem;
			--beam-size: 1.1rem;
		}

		li {
			display: grid;
			grid-template-columns: 8.5rem 1fr;
			align-items: center;
			gap: 1rem;
			background: none;
		}

		.pose {
			left: 0;
			translate: none;
			margin-inline: -0.75rem;
			background: var(--beam) repeat-x 50% var(--feet) / auto var(--beam-size);
			mask-image: linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent);
		}

		.is-hop {
			--lift: -0.6rem;
		}

		.is-leap {
			--lift: -1.4rem;
		}

		.label {
			justify-content: flex-start;
			margin-top: 0;
		}

		.glyph {
			width: 2.6rem;
			padding: 0.4rem;
			border-radius: 0.8rem;
		}

		.strip::before {
			inset: -3rem 0;
			background: linear-gradient(90deg, rgb(240 167 58 / 0.42), rgb(224 112 43 / 0.14) 45%, transparent 70%);
			mask-image: linear-gradient(180deg, transparent, #000 14%, #000 86%, transparent);
		}
	}

	@media (width >= 40rem) and (width < 64rem) {
		.moves {
			width: fit-content;
		}
	}

	@media (width >= 64rem) {
		.moves {
			grid-template-columns: repeat(5, minmax(0, 1fr));
			gap: 0;
		}

		.strip {
			background-image: var(--beam);
		}

		li {
			background: none;
		}

		.label {
			flex-direction: column;
			padding-inline: 0.75rem;
			text-align: center;
		}
	}

	.is-due .pose {
		transform: translateY(-0.6rem) scale(1.08);
	}

	.is-due .glyph {
		background: var(--color-gold);
		box-shadow: 0 0 2.2rem rgb(246 196 83 / 0.6);
		color: var(--color-bark);
	}

	dialog {
		width: 100vw;
		height: 100dvh;
		max-width: none;
		max-height: none;
		padding: 0;
		border: 0;
		background: var(--color-bark);
		color: var(--color-cream);
	}

	dialog::backdrop {
		background: var(--color-bark);
	}
</style>
