<!--
	@component
	The end of the run: squirrel and ghost side by side at sunset, last words and the store badges in the open sky. Its lower
	edge sinks into the footer.
-->
<script lang="ts">
	import finaleTall from '#lib/assets/landing/finale-tall.webp?w=640;941&enhanced';
	import finaleWide from '#lib/assets/landing/finale-wide.webp?w=1000;1672&enhanced';
	import { m } from '#lib/paraglide/messages.js';
	import ArtPicture from './ArtPicture.svelte';
	import StoreBadges from './StoreBadges.svelte';
</script>

<section class="finale" aria-labelledby="finale-heading">
	<div class="painting" aria-hidden="true"><ArtPicture wide={finaleWide} tall={finaleTall} /></div>
	<div class="relative container-page">
		<div class="words">
			<h2 id="finale-heading">{m.home_finale_heading()}</h2>
			<p>{m.home_finale_text()}</p>
			<div class="mt-7"><StoreBadges size="lg" /></div>
		</div>
	</div>
</section>

<style>
	.finale {
		position: relative;
		min-height: max(100svh, 42rem);
		overflow: clip;
	}

	.painting {
		position: absolute;
		inset: 0;
		mask-image: linear-gradient(180deg, transparent, #000 18%, #000 80%, transparent);
	}

	.painting::after {
		content: '';
		position: absolute;
		inset: 0;
		background: radial-gradient(60rem 26rem at 22% 34%, rgb(48 20 52 / 0.5), transparent 75%);
	}

	.painting :global(img) {
		object-position: 72% 100%;
	}

	.words {
		max-width: 38rem;
		padding-top: clamp(9rem, 24svh, 15rem);
	}

	h2 {
		font-size: clamp(3rem, 9vw, 6rem);
		line-height: 0.98;
		text-shadow:
			0 4px 0 rgb(66 24 34 / 0.85),
			0 16px 40px rgb(66 24 34 / 0.7);
	}

	p {
		max-width: 32rem;
		margin-top: 1.25rem;
		font-size: 1.3rem;
		font-weight: 700;
		line-height: 1.5;
		text-wrap: balance;
		text-shadow: 0 1px 14px rgb(66 24 34 / 0.95);
	}

	@media (max-aspect-ratio: 4/5) {
		.words {
			margin-inline: auto;
			padding-top: 8rem;
			text-align: center;
		}

		.words :global(ul) {
			justify-content: center;
		}

		.painting :global(img) {
			object-position: 60% 100%;
		}

		.painting::after {
			background: radial-gradient(34rem 24rem at 50% 28%, rgb(48 20 52 / 0.5), transparent 75%);
		}
	}
</style>
