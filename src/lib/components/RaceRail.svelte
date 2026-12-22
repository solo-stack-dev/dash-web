<!--
	@component
	The page as a course: under the navbar the squirrel runs with the scroll position, the golden ghost a little ahead, until
	both reach the end of the page together. Pure CSS (scroll timeline), decorative, absent where the timeline is unsupported.
-->
<script lang="ts">
	import runGhostSheet from '#lib/assets/sprites/run-ghost-sheet.webp?url';
	import runSheet from '#lib/assets/sprites/run-sheet.webp?url';
</script>

<div class="rail" aria-hidden="true" style:--run-sheet="url({runSheet})" style:--ghost-sheet="url({runGhostSheet})">
	<div class="line"></div>
	<div class="lane is-ghost"><div class="runner"></div></div>
	<div class="lane"><div class="runner"></div></div>
</div>

<style>
	.rail {
		display: none;
	}

	@supports (animation-timeline: scroll()) {
		.rail {
			--size: 2.4rem;
			display: block;
			position: absolute;
			inset: auto 0 0;
			height: 3px;
			overflow-x: clip;
			background: rgb(255 224 138 / 0.14);
			pointer-events: none;
		}

		.line {
			height: 100%;
			background: linear-gradient(90deg, var(--color-ember), var(--color-gold));
			transform-origin: 0 50%;
			animation: fill linear both;
			animation-timeline: scroll(root);
		}

		.lane {
			position: absolute;
			bottom: 0;
			left: 0;
			width: 100%;
			animation: run linear both;
			animation-timeline: scroll(root);
		}

		.lane.is-ghost {
			opacity: 0.85;
			animation-name: lead;
		}

		.runner {
			width: var(--size);
			margin-left: calc(var(--size) * -0.8);
			aspect-ratio: 4 / 3;
			background: var(--run-sheet) 0 0 / 300% 100% no-repeat;
			animation: stride step-end 70;
			animation-timeline: scroll(root);
		}

		.is-ghost .runner {
			background-image: var(--ghost-sheet);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.lane {
			display: none;
		}
	}

	@keyframes fill {
		from {
			transform: scaleX(0);
		}
	}

	@keyframes run {
		from {
			transform: translateX(0);
		}
		to {
			transform: translateX(calc(100% - 1.9rem));
		}
	}

	@keyframes lead {
		from {
			transform: translateX(2.2rem);
		}
		90% {
			transform: translateX(calc(93% - 0.5rem));
		}
		to {
			transform: translateX(100%);
		}
	}

	@keyframes stride {
		0% {
			background-position-x: 0%;
		}
		33% {
			background-position-x: 50%;
		}
		66% {
			background-position-x: 100%;
		}
	}
</style>
