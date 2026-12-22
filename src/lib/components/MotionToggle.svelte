<!--
	@component
	Pause button of the looping pictures (WCAG 2.2.2). All instances share one state (`#lib/motion.svelte.ts`).
-->
<script lang="ts">
	import { motion } from '#lib/motion.svelte.ts';
	import { m } from '#lib/paraglide/messages.js';

	let { class: className = '' }: { class?: string } = $props();
</script>

<button type="button" class="toggle {className}" aria-label={motion.paused ? m.motion_play() : m.motion_pause()} onclick={() => (motion.paused = !motion.paused)}>
	<svg viewBox="0 0 24 24" aria-hidden="true">
		{#if motion.paused}
			<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
		{:else}
			<path d="M8.5 6v12M15.5 6v12" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
		{/if}
	</svg>
</button>

<style>
	.toggle {
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		border-radius: 50%;
		background: rgb(18 13 9 / 0.66);
		box-shadow: 0 0 0 1px rgb(255 224 138 / 0.32);
		color: var(--color-butter);
		cursor: pointer;
		transition: background-color 150ms ease;
	}

	.toggle:hover {
		background: rgb(18 13 9 / 0.9);
	}

	svg {
		width: 1.35rem;
		height: 1.35rem;
	}

	/* Nothing loops under reduced motion */
	@media (prefers-reduced-motion: reduce) {
		.toggle {
			display: none;
		}
	}
</style>
