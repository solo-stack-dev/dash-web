<!--
	@component
	A touch gesture as a glyph: ripples for a tap, a fingertip drawing an arrow for a swipe. `animated` repeats it.
-->
<script lang="ts">
	import type { Action } from '#lib/sprint/sim.ts';

	let { action, animated = false }: { action: Action; animated?: boolean } = $props();

	/** Swipe direction in degrees (0 = right); a hop is a tap */
	const ANGLE: Partial<Record<Action, number>> = { leap: -90, slide: 90, dash: 0, brake: 180 };
	const angle = $derived(ANGLE[action]);
</script>

<svg viewBox="0 0 64 64" aria-hidden="true" class:animated>
	{#if angle === undefined}
		<circle class="ripple" cx="32" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="3" opacity="0.35" />
		<circle class="ripple is-late" cx="32" cy="32" r="14" fill="none" stroke="currentColor" stroke-width="3" opacity="0.6" />
		<circle class="tip" cx="32" cy="32" r="8" fill="currentColor" />
	{:else}
		<g transform="rotate({angle} 32 32)">
			<g class="swipe">
				<path class="trail" d="M12 32h38" stroke="currentColor" stroke-width="5" stroke-linecap="round" fill="none" pathLength="1" />
				<path class="head" d="M39 20l13 12-13 12" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
				<circle class="tip" cx="13" cy="32" r="8" fill="currentColor" />
			</g>
		</g>
	{/if}
</svg>

<style>
	svg {
		display: block;
		width: 100%;
		height: 100%;
		overflow: visible;
	}

	@media (prefers-reduced-motion: no-preference) {
		.animated .ripple {
			transform-origin: 32px 32px;
			animation: ripple 900ms ease-out infinite;
		}

		.animated .ripple.is-late {
			animation-delay: 180ms;
		}

		.animated .swipe {
			animation: swipe 900ms cubic-bezier(0.3, 0.7, 0.3, 1) infinite;
		}

		.animated .trail {
			stroke-dasharray: 1;
			animation: trail 900ms cubic-bezier(0.3, 0.7, 0.3, 1) infinite;
		}
	}

	@keyframes ripple {
		from {
			transform: scale(0.35);
			opacity: 0.9;
		}
		to {
			transform: scale(1.35);
			opacity: 0;
		}
	}

	@keyframes swipe {
		from {
			transform: translateX(-9px);
			opacity: 0.35;
		}
		45%,
		80% {
			transform: translateX(5px);
			opacity: 1;
		}
		to {
			transform: translateX(7px);
			opacity: 0;
		}
	}

	@keyframes trail {
		from {
			stroke-dashoffset: 1;
		}
		45%,
		to {
			stroke-dashoffset: 0;
		}
	}
</style>
