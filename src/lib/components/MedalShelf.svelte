<!--
	@component
	What a run is worth: three medals on one shelf with the gold one in front, then the rest of the facts as plain columns.
-->
<script lang="ts">
	import bronze from '#lib/assets/sprites/medal-bronze.webp?w=240;400;640&enhanced';
	import gold from '#lib/assets/sprites/medal-gold.webp?w=240;400;640&enhanced';
	import silver from '#lib/assets/sprites/medal-silver.webp?w=240;400;640&enhanced';
	import { m } from '#lib/paraglide/messages.js';

	const medals = [
		{ id: 'silver', image: silver, text: m.medal_silver_text },
		{ id: 'gold', image: gold, text: m.medal_gold_text },
		{ id: 'bronze', image: bronze, text: m.medal_bronze_text }
	];

	const facts = [
		{ title: m.feature_acorns_title, text: m.feature_acorns_text },
		{ title: m.feature_retry_title, text: m.feature_retry_text },
		{ title: m.feature_free_title, text: m.feature_free_text }
	];
</script>

<section class="medals" aria-labelledby="medals-heading">
	<div class="container-page text-center">
		<h2 id="medals-heading" class="text-section leading-none sm:text-6xl">{m.medals_heading()}</h2>
		<ul class="shelf">
			{#each medals as medal (medal.id)}
				<li class="is-{medal.id}">
					<enhanced:img src={medal.image} alt="" sizes="(min-width: 1024px) 320px, 40vw" loading="lazy" />
					<p>{medal.text()}</p>
				</li>
			{/each}
		</ul>
	</div>

	<div class="container-page">
		<ul class="facts">
			{#each facts as fact, index (index)}
				<li>
					<h3>{fact.title()}</h3>
					<p>{fact.text()}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.medals {
		position: relative;
		padding-block: 7rem 9rem;
		overflow-x: clip;
		background: radial-gradient(60rem 34rem at 50% 24rem, rgb(240 167 58 / 0.26), transparent 70%);
	}

	.shelf {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		justify-items: center;
		gap: 2rem 1rem;
		margin-top: 3rem;
	}

	.shelf li {
		display: grid;
		justify-items: center;
		align-content: start;
	}

	.shelf .is-gold {
		grid-column: 1 / -1;
		order: -1;
	}

	.shelf :global(img) {
		display: block;
		width: 9rem;
		height: auto;
		filter: drop-shadow(0 22px 26px rgb(0 0 0 / 0.55));
		transform-origin: 50% 0;
	}

	.shelf .is-gold :global(img) {
		width: 15rem;
		filter: drop-shadow(0 0 3.5rem rgb(246 196 83 / 0.45)) drop-shadow(0 26px 30px rgb(0 0 0 / 0.55));
	}

	.shelf p {
		max-width: 17rem;
		margin-top: 1rem;
		font-size: 1.15rem;
		font-weight: 700;
		line-height: 1.4;
		text-wrap: balance;
		color: var(--color-parchment);
	}

	.shelf .is-gold p {
		font-size: 1.35rem;
		font-weight: 800;
		color: var(--color-butter);
	}

	@media (width >= 48rem) {
		.shelf {
			grid-template-columns: 1fr 1.25fr 1fr;
			align-items: end;
			gap: 2rem;
		}

		.shelf .is-gold {
			grid-column: auto;
			order: 0;
		}

		.shelf :global(img) {
			width: 13rem;
		}

		.shelf .is-gold :global(img) {
			width: 20rem;
		}
	}

	.facts {
		display: grid;
		gap: 2.5rem;
		margin-top: 5rem;
	}

	.facts li {
		padding-top: 1.5rem;
		border-top: 3px solid var(--color-grain);
	}

	.facts h3 {
		font-size: 2rem;
		line-height: 1.1;
		color: var(--color-cream);
	}

	.facts p {
		margin-top: 0.75rem;
		font-size: 1.125rem;
		line-height: 1.6;
		color: var(--color-parchment);
	}

	@media (width >= 64rem) {
		.facts {
			grid-template-columns: repeat(3, minmax(0, 1fr));
			gap: 3rem;
			margin-top: 6rem;
		}
	}

	/* The medals swing in as they come into view */
	@supports (animation-timeline: view()) {
		@media (prefers-reduced-motion: no-preference) {
			.shelf :global(img) {
				animation: swing linear both;
				animation-timeline: view();
				animation-range: entry 10% cover 45%;
			}
		}
	}

	@keyframes swing {
		from {
			transform: translateY(5rem) rotate(-14deg) scale(0.8);
			opacity: 0;
		}
		55% {
			transform: rotate(7deg);
			opacity: 1;
		}
		80% {
			transform: rotate(-3deg);
		}
	}
</style>
