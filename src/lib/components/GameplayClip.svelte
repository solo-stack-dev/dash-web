<!--
	@component
	Silent gameplay loop. The poster is a normal lazy image; the video loads and plays only while it is on screen, never under
	reduced motion, and stops with the page's pause button (MotionToggle).
-->
<script lang="ts">
	import type { Picture } from '@sveltejs/enhanced-img';
	import { motion } from '#lib/motion.svelte.ts';

	let { webm, mp4, poster, label, sizes }: { webm: string; mp4: string; poster: Picture; label: string; sizes: string } = $props();

	let video: HTMLVideoElement;
	let visible = $state(false);
	let playing = $state(false);

	$effect(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { threshold: 0.35 });
		observer.observe(video);
		return () => observer.disconnect();
	});

	$effect(() => {
		// A rejected play() (data saver, low power mode) just leaves the poster
		if (visible && !motion.paused) video.play().catch(() => {});
		else video.pause();
	});
</script>

<div class="clip" role="img" aria-label={label}>
	<enhanced:img src={poster} alt="" {sizes} loading="lazy" class="poster" />
	<!-- `muted` also as a property: Svelte sets the attribute only, and iOS checks the property before it plays inline -->
	<video bind:this={video} class:playing muted loop playsinline preload="none" disablepictureinpicture tabindex="-1" onplaying={() => (playing = true)}>
		<source src={webm} type="video/webm; codecs=av01.0.08M.10" />
		<source src={mp4} type="video/mp4" />
	</video>
</div>

<style>
	.clip {
		position: relative;
		aspect-ratio: 16 / 9;
	}

	.clip :global(.poster),
	video {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	video {
		position: absolute;
		inset: 0;
		opacity: 0;
		transition: opacity 300ms ease;
	}

	.playing {
		opacity: 1;
	}
</style>
