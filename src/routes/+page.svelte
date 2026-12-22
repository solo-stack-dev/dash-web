<!--
	Homepage: one run from the first glide to the sunset. Hero (squirrel and ghost through the wordmark), a playable sprint
	against the ghost with the five moves, the five worlds as full screen paintings with silent gameplay and their courses,
	medals and facts, and the finale with the store badges. Fully prerendered; the sprint's renderer and the gameplay loops
	load when they come near the viewport.
-->
<script lang="ts">
	import Finale from '#lib/components/Finale.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import MedalShelf from '#lib/components/MedalShelf.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import SprintSection from '#lib/components/SprintSection.svelte';
	import WorldChapter from '#lib/components/WorldChapter.svelte';
	import { m } from '#lib/paraglide/messages.js';
	import { OG_IMAGE } from '#lib/site.ts';
	import { worlds } from '#lib/worlds.ts';
</script>

<Seo title={m.home_meta_title()} description={m.home_meta_description()} path="/" image={OG_IMAGE} imageAlt={m.home_og_image_alt()} />

<Hero />
<SprintSection />

<div id="worlds">
	<div class="relative z-10 container-page text-center">
		<h2 class="text-section leading-none sm:text-6xl">{m.home_worlds_heading()}</h2>
		<p class="mx-auto mt-4 max-w-2xl text-lg text-parchment">{m.home_worlds_intro()}</p>
	</div>
	{#each worlds as world, index (world.id)}
		<WorldChapter {world} number={index + 1} flip={index % 2 === 1} />
	{/each}
</div>

<MedalShelf />
<Finale />
