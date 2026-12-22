<!--
	@component
	The opening: Dashnut glides after the golden ghost through the wordmark, above all five worlds. Layers from back to front:
	painting, wordmark, squirrel and ghost, drifting leaves, foreground foliage, words. The layers move at different speeds with
	the scroll position (scroll timeline) and a little with the mouse. Still under reduced motion and while paused.
-->
<script lang="ts">
	import acorn from '#lib/assets/sprites/acorn.webp?enhanced';
	import foreground from '#lib/assets/landing/foreground-leaves.webp?w=900;1448;2172&enhanced';
	import ghost from '#lib/assets/landing/ghost-glide.webp?w=400;800;1200&enhanced';
	import leaf1 from '#lib/assets/landing/leaf-1.webp?enhanced';
	import leaf2 from '#lib/assets/landing/leaf-2.webp?enhanced';
	import leaf3 from '#lib/assets/landing/leaf-3.webp?enhanced';
	import plateTall from '#lib/assets/landing/plate-tall.webp?w=640;941&enhanced';
	import plateWide from '#lib/assets/landing/plate-wide.webp?w=1000;1672&enhanced';
	import squirrel from '#lib/assets/landing/squirrel-glide.webp?w=480;960;1600&enhanced';
	import { motion } from '#lib/motion.svelte.ts';
	import { m } from '#lib/paraglide/messages.js';
	import { GAME_NAME } from '#lib/site.ts';
	import ArtPicture from './ArtPicture.svelte';
	import MotionToggle from './MotionToggle.svelte';
	import StoreBadges from './StoreBadges.svelte';

	let hero: HTMLElement;

	const leaves = [
		{ image: leaf1, x: 12, size: 2.6, time: 15, delay: -3 },
		{ image: leaf2, x: 31, size: 1.7, time: 19, delay: -11 },
		{ image: leaf3, x: 47, size: 1.3, time: 23, delay: -6 },
		{ image: leaf2, x: 66, size: 2.2, time: 17, delay: -14 },
		{ image: leaf1, x: 81, size: 1.5, time: 21, delay: -1 },
		{ image: leaf3, x: 93, size: 2.4, time: 16, delay: -9 }
	];

	$effect(() => {
		if (!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
		let frame = 0;
		const move = (event: PointerEvent) => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => {
				hero.style.setProperty('--mx', String(motion.paused ? 0 : event.clientX / innerWidth - 0.5));
				hero.style.setProperty('--my', String(motion.paused ? 0 : event.clientY / innerHeight - 0.5));
			});
		};
		hero.addEventListener('pointermove', move, { passive: true });
		return () => {
			cancelAnimationFrame(frame);
			hero.removeEventListener('pointermove', move);
		};
	});
</script>

<section bind:this={hero} class="hero" class:is-still={motion.paused}>
	<div class="plate" aria-hidden="true"><ArtPicture wide={plateWide} tall={plateTall} eager /></div>
	<div class="dusk" aria-hidden="true"></div>

	<div class="sky">
		<h1 class="wordmark text-wordmark">{GAME_NAME}</h1>
		<div class="chase" role="img" aria-label={m.home_hero_art_alt()}>
			<div class="flyer is-ghost">
				<div class="bob"><enhanced:img src={ghost} alt="" sizes="(max-aspect-ratio: 4/5) 56vw, 36vw" fetchpriority="high" /></div>
			</div>
			<div class="flyer">
				<div class="bob"><enhanced:img src={squirrel} alt="" sizes="(max-aspect-ratio: 4/5) 78vw, 46vw" fetchpriority="high" /></div>
			</div>
		</div>
	</div>

	<div class="leaves" aria-hidden="true">
		{#each leaves as leaf, index (index)}
			<div class="leaf" style:left="{leaf.x}%" style:width="{leaf.size}rem" style:animation-duration="{leaf.time}s" style:animation-delay="{leaf.delay}s">
				<enhanced:img src={leaf.image} alt="" />
			</div>
		{/each}
	</div>

	<div class="foreground" aria-hidden="true"><enhanced:img src={foreground} alt="" sizes="max(100vw, 60rem)" /></div>
	<div class="floor" aria-hidden="true"></div>

	<div class="words container-page">
		<p class="tagline font-display">{m.home_hero_subtitle()}</p>
		<p class="pitch">{m.home_hero_pitch()}</p>
		<div class="actions">
			<a href="#sprint" class="btn-gold">
				<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor" /></svg>
				{m.home_hero_play()}
			</a>
			<StoreBadges />
		</div>
		<p class="eyebrow"><enhanced:img src={acorn} alt="" />{m.home_hero_eyebrow()}</p>
	</div>
	<MotionToggle class="hero-toggle" />
</section>

<style>
	.hero {
		--mx: 0;
		--my: 0;
		position: relative;
		display: grid;
		grid-template-rows: 1fr auto;
		min-height: max(100svh, 40rem);
		margin-top: -4rem;
		padding-top: 4rem;
		overflow: clip;
		isolation: isolate;
		background: #2a5cae;
	}

	@media (width >= 40rem) {
		.hero {
			margin-top: -4.5rem;
			padding-top: 4.5rem;
		}
	}

	.plate,
	.dusk,
	.leaves {
		position: absolute;
		inset: 0;
	}

	.plate {
		inset: -1.5%;
		z-index: -4;
		translate: calc(var(--mx) * -0.8%) calc(var(--my) * -0.8%);
		transition: translate 500ms ease-out;
	}

	/* Behind the navbar, so its links read on the bright sky */
	.dusk {
		z-index: -3;
		background: linear-gradient(180deg, rgb(14 26 58 / 0.62), rgb(14 26 58 / 0.2) 12%, transparent 24%);
	}

	/* The flyers and the words stand in front of the foliage */
	.sky,
	.words {
		z-index: 1;
	}

	.sky {
		position: relative;
		display: grid;
		justify-items: center;
		align-content: start;
	}

	.wordmark {
		grid-area: 1 / 1;
		margin-top: clamp(0.25rem, 2svh, 1.5rem);
		line-height: 1;
		letter-spacing: -0.01em;
		color: var(--color-butter);
		background: linear-gradient(180deg, #fffbe9 16%, #ffeaa8 40%, #fccf5c 62%, #f39a31 86%);
		-webkit-background-clip: text;
		background-clip: text;
		-webkit-text-fill-color: transparent;
		filter: drop-shadow(0 0.022em 0 #6b3411) drop-shadow(0 0.022em 0 #54270c) drop-shadow(0 0.09em 0.12em rgb(16 22 52 / 0.55));
	}

	/* The chase: sizes in units of the wordmark, so both keep their overlap at every window size */
	.chase {
		grid-area: 1 / 1;
		position: relative;
		width: min(100vw, 100rem);
		height: 2em;
		font-size: var(--text-wordmark);
	}

	.flyer {
		position: absolute;
		top: 0.86em;
		left: calc(50% - 2em);
		width: 2.5em;
		translate: calc(var(--mx) * 1.6rem) calc(var(--my) * 1rem);
		transition: translate 400ms ease-out;
	}

	.flyer.is-ghost {
		top: 0.68em;
		left: calc(50% + 0.5em);
		width: 1.7em;
		translate: calc(var(--mx) * 2.6rem) calc(var(--my) * 1.6rem);
		filter: drop-shadow(0 0 0.09em rgb(255 224 138 / 0.85));
	}

	.flyer :global(img) {
		display: block;
		width: 100%;
		height: auto;
	}

	.flyer:not(.is-ghost) :global(img) {
		filter: drop-shadow(0 0.08em 0.09em rgb(16 22 52 / 0.45));
	}

	/* Behind the two flyers: a leaf across a face looks like a mistake */
	.leaves {
		z-index: -2;
		overflow: hidden;
		pointer-events: none;
	}

	.leaf {
		position: absolute;
		top: -4rem;
	}

	.leaf :global(img) {
		display: block;
		width: 100%;
		height: auto;
	}

	.foreground {
		position: absolute;
		inset: auto 0 -1px;
		display: flex;
		justify-content: center;
		pointer-events: none;
	}

	.foreground :global(img) {
		flex: none;
		width: max(106%, 60rem);
		height: auto;
		translate: calc(var(--mx) * 2.5rem) 0;
		transition: translate 350ms ease-out;
	}

	/* The hero sinks into the dark of the next section; the glow behind the words keeps them readable */
	.floor {
		position: absolute;
		inset: auto 0 -1px;
		height: 30rem;
		max-height: 72%;
		background:
			radial-gradient(48rem 17rem at 50% 58%, rgb(18 13 9 / 0.78), rgb(18 13 9 / 0.45) 55%, transparent),
			linear-gradient(180deg, transparent 20%, rgb(18 13 9 / 0.45) 60%, var(--color-bark) 98%);
	}

	.words {
		position: relative;
		display: grid;
		justify-items: center;
		padding-bottom: clamp(1.75rem, 5svh, 3.5rem);
		text-align: center;
	}

	.tagline {
		font-size: clamp(1.75rem, 6.6vw, 3.1rem);
		line-height: 1.08;
		text-wrap: balance;
		text-shadow:
			0 3px 0 rgb(42 24 12 / 0.9),
			0 8px 26px rgb(18 13 9 / 0.9);
	}

	.pitch {
		max-width: 36rem;
		margin-top: 0.75rem;
		font-size: 1.2rem;
		font-weight: 600;
		line-height: 1.5;
		text-wrap: balance;
		text-shadow: 0 1px 12px rgb(18 13 9 / 0.95);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 1rem 1.25rem;
		margin-top: 1.5rem;
	}

	.actions :global(ul) {
		justify-content: center;
	}

	.actions svg {
		width: 1.35rem;
		height: 1.35rem;
	}

	/* Leaves the corner to the pause button */
	.eyebrow {
		display: flex;
		margin-inline: 3rem;
		align-items: center;
		gap: 0.45rem;
		margin-top: 1.25rem;
		font-weight: 800;
		color: var(--color-butter);
	}

	.eyebrow :global(img) {
		width: 1.35rem;
		height: auto;
	}

	.hero :global(.hero-toggle) {
		position: absolute;
		right: 1rem;
		bottom: 1rem;
	}

	/* Landscape: wordmark and chase take what the words leave of the window height */
	@media (min-aspect-ratio: 4/5) {
		.hero {
			--text-wordmark: clamp(6rem, min(21vw, (100svh - 24rem) / 2), 19rem);
		}
	}

	@media (width >= 64rem) {
		.hero {
			--text-wordmark: clamp(6rem, min(21vw, (100svh - 22.5rem) / 2), 19rem);
		}

		.pitch {
			max-width: 48rem;
		}
	}

	/* A phone in landscape: the button fits under the chase, the pitch follows below */
	@media (min-aspect-ratio: 4/5) and (height < 30rem) {
		.hero {
			--text-wordmark: clamp(4.5rem, 22svh, 6rem);
			min-height: 0;
		}

		.tagline {
			font-size: 1.9rem;
		}

		.actions {
			order: 1;
			margin-top: 0.75rem;
		}

		.pitch,
		.eyebrow {
			order: 2;
		}

		.pitch {
			max-width: 48rem;
			margin-top: 1.25rem;
		}

		.floor {
			height: 80%;
			background: linear-gradient(180deg, transparent, rgb(18 13 9 / 0.6) 40%, var(--color-bark) 98%);
		}
	}

	/* Portrait: ghost above, squirrel below, both large */
	@media (max-aspect-ratio: 4/5) {
		.sky {
			align-content: center;
		}

		.wordmark {
			margin-top: 0;
		}

		.chase {
			height: 3.6em;
		}

		.flyer {
			top: 1.95em;
			left: calc(50% - 1.95em);
			width: 3.25em;
		}

		.flyer.is-ghost {
			top: 1.02em;
			left: calc(50% - 0.12em);
			width: 2.05em;
		}

		.actions {
			margin-top: 1.25rem;
		}

		.floor {
			height: 34rem;
		}
	}

	@media (prefers-reduced-motion: no-preference) {
		/* They fly in once, then hang in the wind */
		.flyer {
			animation: arrive 1100ms cubic-bezier(0.2, 0.8, 0.25, 1) both;
		}

		.flyer.is-ghost {
			animation-duration: 850ms;
		}

		.bob {
			animation: bob 5.2s ease-in-out infinite alternate;
		}

		.is-ghost .bob {
			animation-duration: 4.1s;
			animation-delay: -1.7s;
		}

		.leaf {
			animation: fall 18s linear infinite;
		}

		.is-still .bob,
		.is-still .leaf {
			animation-play-state: paused;
		}

		@supports (animation-timeline: scroll()) {
			.plate :global(img) {
				animation: sink linear both;
				animation-timeline: scroll(root);
				animation-range: 0 100vh;
			}

			.wordmark {
				animation: lag linear both;
				animation-timeline: scroll(root);
				animation-range: 0 100vh;
			}

			.chase {
				animation: escape linear both;
				animation-timeline: scroll(root);
				animation-range: 0 90vh;
			}

			.foreground {
				animation: rise linear both;
				animation-timeline: scroll(root);
				animation-range: 0 100vh;
			}
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.leaves {
			display: none;
		}
	}

	@keyframes arrive {
		from {
			transform: translate(-60vw, 9vh) rotate(-7deg);
		}
	}

	@keyframes bob {
		from {
			transform: translateY(-0.035em) rotate(-1.3deg);
		}
		to {
			transform: translateY(0.05em) rotate(1.4deg);
		}
	}

	@keyframes fall {
		from {
			transform: translate(6vw, 0) rotate(0deg);
		}
		25% {
			transform: translate(-2vw, 28vh) rotate(110deg);
		}
		50% {
			transform: translate(3vw, 56vh) rotate(170deg);
		}
		75% {
			transform: translate(-7vw, 84vh) rotate(290deg);
		}
		to {
			transform: translate(-4vw, 116vh) rotate(380deg);
		}
	}

	@keyframes sink {
		to {
			transform: translateY(14%);
		}
	}

	@keyframes lag {
		to {
			transform: translateY(26vh);
		}
	}

	/* Scrolling lets them fly out of the picture, to the right */
	@keyframes escape {
		to {
			transform: translate(34vw, 4vh) rotate(-6deg);
		}
	}

	@keyframes rise {
		to {
			transform: translateY(-4vh) scale(1.06);
		}
	}
</style>
