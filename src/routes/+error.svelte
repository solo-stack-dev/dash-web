<!--
	All errors, incl. unmatched URLs (404 at runtime): Dashnut glides through the hero's sky in the wrong direction. No
	hreflang: the root layout emits alternates only for status 200.
-->
<script lang="ts">
	import { page } from '$app/state';
	import plateTall from '#lib/assets/landing/plate-tall.webp?w=640;941&enhanced';
	import plateWide from '#lib/assets/landing/plate-wide.webp?w=1000;1672&enhanced';
	import squirrel from '#lib/assets/landing/squirrel-glide.webp?w=480;960&enhanced';
	import ArtPicture from '#lib/components/ArtPicture.svelte';
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';

	const status = $derived(page.status);
	const notFound = $derived(status === 404);
</script>

<svelte:head>
	<title>{m.error_title({ status: String(status) })}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="lost">
	<div class="painting" aria-hidden="true"><ArtPicture wide={plateWide} tall={plateTall} eager /></div>
	<div class="relative container-page grid justify-items-center text-center">
		<p class="status font-display">{status}</p>
		<enhanced:img src={squirrel} alt="" sizes="(min-width: 640px) 480px, 80vw" class="squirrel" />
		<h1 class="text-4xl leading-tight sm:text-6xl">{notFound ? m.error_not_found_heading() : m.error_generic_heading()}</h1>
		<p class="text">{notFound ? m.error_not_found_text() : m.error_generic_text()}</p>
		<a href={localizeHref('/')} class="mt-7 btn-gold">{m.error_back_home()}</a>
	</div>
</section>

<style>
	.lost {
		position: relative;
		display: grid;
		align-items: end;
		min-height: max(88svh, 40rem);
		margin-top: -4.5rem;
		padding-block: 6rem 3rem;
	}

	.painting {
		position: absolute;
		inset: 0;
		mask-image: linear-gradient(180deg, #000 72%, transparent);
	}

	.painting::after {
		content: '';
		position: absolute;
		inset: 0;
		background:
			linear-gradient(180deg, rgb(14 26 58 / 0.62), transparent 24%), radial-gradient(46rem 20rem at 50% 82%, rgb(18 13 9 / 0.82), rgb(18 13 9 / 0.45) 55%, transparent);
	}

	.status {
		font-size: clamp(8rem, 24vw, 15rem);
		line-height: 0.9;
		color: var(--color-butter);
		text-shadow:
			0 0.03em 0 #6b3411,
			0 0.1em 0.14em rgb(16 22 52 / 0.6);
	}

	/* Mirrored: the only place where he does not fly to the right */
	.lost :global(.squirrel) {
		width: min(30rem, 84vw);
		height: auto;
		margin-block: -3.5rem 1rem;
		transform: scaleX(-1);
		filter: drop-shadow(0 18px 22px rgb(16 22 52 / 0.45));
	}

	h1 {
		text-shadow:
			0 3px 0 rgb(42 24 12 / 0.9),
			0 10px 30px rgb(18 13 9 / 0.9);
	}

	.text {
		max-width: 28rem;
		margin-top: 0.75rem;
		font-size: 1.2rem;
		font-weight: 600;
		text-shadow: 0 1px 12px rgb(18 13 9 / 0.95);
	}
</style>
