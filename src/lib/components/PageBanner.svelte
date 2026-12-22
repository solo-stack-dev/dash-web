<!--
	@component
	Head of the pages behind the homepage: a strip of the hero's sky under the navbar that sinks into the dark, with the page
	title and an optional intro. `width` matches the column of the page below.
-->
<script lang="ts">
	import plate from '#lib/assets/landing/plate-wide.webp?w=1000;1672&enhanced';

	let { title, intro, width = 'max-w-3xl' }: { title: string; intro?: string; width?: 'max-w-3xl' | 'max-w-4xl' } = $props();
</script>

<header class="banner">
	<div class="sky" aria-hidden="true"><enhanced:img src={plate} alt="" sizes="max(100vw, 62rem)" fetchpriority="high" /></div>
	<div class="relative container-page {width}">
		<h1 class="text-section leading-none sm:text-7xl">{title}</h1>
		{#if intro}<p class="intro">{intro}</p>{/if}
	</div>
</header>

<style>
	.banner {
		position: relative;
		margin-top: -4.5rem;
		padding-block: 9rem 2.5rem;
		overflow-x: clip;
	}

	@media (width >= 40rem) {
		.banner {
			padding-block: 11rem 3rem;
		}
	}

	.sky {
		position: absolute;
		inset: 0;
		overflow: hidden;
		mask-image: linear-gradient(180deg, #000 35%, transparent);
	}

	.sky::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(180deg, rgb(14 26 58 / 0.62), rgb(14 26 58 / 0.3) 35%, rgb(18 13 9 / 0.75) 80%);
	}

	.sky :global(img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 20% 12%;
	}

	h1 {
		overflow-wrap: break-word;
		text-shadow:
			0 3px 0 rgb(42 24 12 / 0.95),
			0 12px 34px rgb(12 18 42 / 0.8);
	}

	.intro {
		max-width: 34rem;
		margin-top: 1.1rem;
		font-size: 1.2rem;
		font-weight: 600;
		line-height: 1.55;
		text-shadow: 0 1px 12px rgb(12 14 26 / 0.95);
	}
</style>
