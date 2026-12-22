<!--
	@component
	One world as a full screen chapter: its painting edge to edge, name and one line of text in a shaded corner, a gameplay
	loop in a phone, and its eight courses. The top of the painting fades in over the chapter above, so the worlds melt into
	each other. `flip` puts the phone on the left.
-->
<script lang="ts">
	import acorn from '#lib/assets/sprites/acorn.webp?enhanced';
	import medal from '#lib/assets/sprites/medal-gold.webp?w=48;96&enhanced';
	import { m } from '#lib/paraglide/messages.js';
	import type { World } from '#lib/worlds.ts';
	import GameplayClip from './GameplayClip.svelte';
	import MotionToggle from './MotionToggle.svelte';
	import PhoneFrame from './PhoneFrame.svelte';

	let { world, number, flip = false }: { world: World; number: number; flip?: boolean } = $props();
</script>

<section id={world.id} class="chapter is-{world.id}" class:flip aria-labelledby="{world.id}-name">
	<div class="painting" aria-hidden="true">
		<enhanced:img src={world.painting} alt="" sizes="(min-aspect-ratio: 16/9) 100vw, 178vh" loading="lazy" />
	</div>
	<div class="shade" aria-hidden="true"></div>

	<div class="relative container-page">
		<div class="spread">
			<div class="words">
				<p class="number font-display" aria-hidden="true">{number}</p>
				<h3 id="{world.id}-name" class="text-world leading-none text-cream">{world.name}</h3>
				<p class="mt-4 max-w-md text-xl leading-relaxed text-cream">{world.text()}</p>
				<p class="access mt-5">{world.access()}</p>
			</div>
			<div class="phone">
				<PhoneFrame>
					<GameplayClip {...world.clip} label={m.clip_label({ world: world.name })} sizes="(min-width: 1024px) 720px, 94vw" />
				</PhoneFrame>
				<MotionToggle class="clip-toggle" />
			</div>
		</div>
	</div>

	<!-- svelte-ignore a11y_no_noninteractive_tabindex (a scrollable strip on phones needs the keyboard) -->
	<ol class="courses" aria-label={m.world_courses_label({ world: world.name })} tabindex="0">
		{#each world.courses as course, index (course.name)}
			<li class:is-acorn={index === 6} class:is-gold={index === 7}>
				<div class="frame">
					<enhanced:img src={course.painting} alt="" sizes="(min-width: 1024px) 150px, 44vw" loading="lazy" />
					{#if index === 6}
						<p class="unlock"><enhanced:img src={acorn} alt="" />{m.unlock_acorns()}</p>
					{:else if index === 7}
						<p class="unlock"><enhanced:img src={medal} alt="" sizes="24px" />{m.unlock_gold()}</p>
					{/if}
				</div>
				<p class="name">{course.name}</p>
			</li>
		{/each}
	</ol>
</section>

<style>
	.chapter {
		--fade: clamp(5rem, 16vh, 11rem);
		--ink: 18 13 9;
		--melt: linear-gradient(180deg, transparent, #000 var(--fade));
		position: relative;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		gap: clamp(1.75rem, 4vh, 3rem);
		min-height: min(100svh, 62rem);
		margin-top: calc(var(--fade) * -1);
		padding-block: calc(var(--fade) + 4rem) calc(var(--fade) + 1.5rem);
		overflow: clip;
	}

	/* The last one also melts into the dark below */
	.chapter:last-child {
		--melt: linear-gradient(180deg, transparent, #000 var(--fade), #000 calc(100% - var(--fade)), transparent);
	}

	.is-kitewoods {
		--ink: 52 17 8;
	}

	.is-frostwell {
		--ink: 6 22 42;
	}

	.is-bloomworks {
		--ink: 12 38 30;
	}

	.is-citadel {
		--ink: 10 32 62;
	}

	.painting {
		position: absolute;
		inset: 0;
		mask-image: var(--melt);
	}

	.painting :global(img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	/* Shade only where text stands: the corner of the words and the strip of courses. The painting stays bright elsewhere. */
	.shade {
		position: absolute;
		inset: 0;
		background:
			radial-gradient(75% 62% at 8% 48%, rgb(var(--ink) / 0.86), rgb(var(--ink) / 0.5) 45%, transparent 78%),
			linear-gradient(0deg, rgb(var(--ink) / 0.92), transparent 38%);
		mask-image: var(--melt);
	}

	.flip .shade {
		background:
			radial-gradient(75% 62% at 92% 48%, rgb(var(--ink) / 0.86), rgb(var(--ink) / 0.5) 45%, transparent 78%),
			linear-gradient(0deg, rgb(var(--ink) / 0.92), transparent 38%);
	}

	/* Phones: the words sit on the middle of the painting, so all of it below the melting edge is shaded */
	@media (width < 64rem) {
		.shade,
		.flip .shade {
			background: linear-gradient(180deg, transparent 8%, rgb(var(--ink) / 0.6) 26%, rgb(var(--ink) / 0.55) 70%, rgb(var(--ink) / 0.9));
		}
	}

	.spread {
		display: grid;
		gap: 1.75rem;
	}

	.words {
		text-shadow: 0 2px 14px rgb(var(--ink) / 0.9);
	}

	.number {
		font-size: 1.75rem;
		line-height: 1;
		color: var(--color-gold);
	}

	.words h3 {
		margin-top: 0.4rem;
		text-shadow:
			0 3px 0 rgb(var(--ink) / 0.9),
			0 14px 34px rgb(var(--ink) / 0.9);
	}

	.access {
		display: inline-block;
		padding: 0.35rem 0.95rem;
		border-radius: 999px;
		background: rgb(var(--ink) / 0.78);
		box-shadow: 0 0 0 1px rgb(255 224 138 / 0.4);
		font-weight: 800;
		color: var(--color-butter);
	}

	.phone {
		position: relative;
	}

	.phone :global(.clip-toggle) {
		position: absolute;
		right: 6%;
		bottom: 9%;
		opacity: 0.85;
	}

	@media (width >= 64rem) {
		.spread {
			grid-template-columns: 5fr 7fr;
			align-items: center;
			gap: 3rem;
		}

		.flip .spread {
			grid-template-columns: 7fr 5fr;
		}

		.flip .words {
			order: 2;
		}

		.phone {
			rotate: 1.2deg;
		}

		.flip .phone {
			rotate: -1.2deg;
		}
	}

	/* The eight courses: a row on desktop, a swipeable strip on phones */
	.courses {
		position: relative;
		display: grid;
		grid-auto-flow: column;
		grid-auto-columns: 42%;
		gap: 0.75rem;
		overflow-x: auto;
		overscroll-behavior-x: contain;
		scroll-snap-type: x proximity;
		scroll-padding-inline: 1rem;
		padding: 0.5rem 1rem;
		scrollbar-width: none;
	}

	.courses::-webkit-scrollbar {
		display: none;
	}

	.courses li {
		scroll-snap-align: start;
	}

	@media (width >= 40rem) {
		.courses {
			grid-auto-columns: 24%;
			padding-inline: 1.5rem;
		}
	}

	@media (width >= 64rem) {
		.courses {
			grid-template-columns: repeat(8, minmax(0, 1fr));
			grid-auto-flow: row;
			width: 100%;
			max-width: 76rem;
			margin-inline: auto;
			padding-inline: 2rem;
			overflow: visible;
		}
	}

	.frame {
		position: relative;
		overflow: hidden;
		border-radius: 0.9rem;
		box-shadow:
			0 0 0 2px rgb(255 243 218 / 0.28),
			0 14px 26px -12px rgb(0 0 0 / 0.8);
		transition:
			translate 250ms var(--ease-spring),
			box-shadow 200ms ease;
	}

	li:hover .frame {
		translate: 0 -0.35rem;
		box-shadow:
			0 0 0 2px var(--color-gold),
			0 22px 30px -12px rgb(0 0 0 / 0.8);
	}

	.frame :global(img) {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 16 / 9;
		object-fit: cover;
	}

	.is-gold .frame,
	.is-acorn .frame {
		box-shadow:
			0 0 0 2px var(--color-gold),
			0 14px 30px -10px rgb(240 167 58 / 0.55);
	}

	.unlock {
		position: absolute;
		inset: auto 0 0;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.3rem;
		padding: 0.9rem 0.3rem 0.25rem;
		background: linear-gradient(0deg, rgb(18 13 9 / 0.92) 40%, transparent);
		font-size: 0.85rem;
		font-weight: 800;
		color: var(--color-butter);
		white-space: nowrap;
	}

	.unlock :global(img) {
		width: 1.15rem;
		height: auto;
		aspect-ratio: auto;
	}

	.name {
		margin-top: 0.5rem;
		font-size: 0.9rem;
		font-weight: 800;
		line-height: 1.2;
		color: var(--color-cream);
		text-shadow: 0 1px 8px rgb(var(--ink));
	}

	/* The painting drifts slower than the page (compositor only) */
	@supports (animation-timeline: view()) {
		@media (prefers-reduced-motion: no-preference) {
			.painting :global(img) {
				height: 116%;
				animation: drift linear both;
				animation-timeline: view(block);
			}
		}
	}

	@keyframes drift {
		from {
			transform: translateY(-13%);
		}
		to {
			transform: translateY(0);
		}
	}
</style>
