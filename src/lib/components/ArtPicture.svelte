<!--
	@component
	One painting in two crops: `wide` for landscape windows, `tall` for portrait ones. Decorative, fills its box.
	`eager` is for the picture at the top of the page.
-->
<script lang="ts">
	import type { Picture } from '@sveltejs/enhanced-img';

	let { wide, tall, eager = false }: { wide: Picture; tall: Picture; eager?: boolean } = $props();

	const PORTRAIT = '(max-aspect-ratio: 4/5)';
	// The picture covers a box of about one window height, so in a narrow window it is wider than the window
	const sizes = { tall: 'max(100vw, 57vh)', wide: 'max(100vw, 178vh)' };
</script>

<picture>
	{#each Object.entries(tall.sources) as [format, srcset] (format)}
		<source media={PORTRAIT} type="image/{format}" {srcset} sizes={sizes.tall} />
	{/each}
	{#each Object.entries(wide.sources) as [format, srcset] (format)}
		<source type="image/{format}" {srcset} sizes={sizes.wide} />
	{/each}
	<img src={wide.img.src} alt="" width={wide.img.w} height={wide.img.h} loading={eager ? 'eager' : 'lazy'} fetchpriority={eager ? 'high' : undefined} />
</picture>

<style>
	picture {
		display: contents;
	}

	img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
</style>
