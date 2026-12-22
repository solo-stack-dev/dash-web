/**
 * Draws the sprint (sim.ts) on a canvas and runs its loop: the demo run, the race, falls and the finish. Loaded on demand by
 * SprintStage.svelte, which owns input, prompts and results. Sprites and props come from scripts/game-art.mjs.
 */
import acornUrl from '#lib/assets/sprint/acorn.webp?url';
import beamUrl from '#lib/assets/sprint/beam.webp?url';
import bladeUrl from '#lib/assets/sprint/blade.webp?url';
import dangerUrl from '#lib/assets/sprint/danger.webp?url';
import flagUrl from '#lib/assets/sprint/flag.webp?url';
import ghostUrl from '#lib/assets/sprint/ghost.webp?url';
import roomUrl from '#lib/assets/sprint/room.webp?url';
import spikeUrl from '#lib/assets/sprint/spike.webp?url';
import squirrelUrl from '#lib/assets/sprint/squirrel.webp?url';
import {
	BEAM_DEPTH,
	CUES,
	DT,
	LOW,
	Pilot,
	Runner,
	TRACK,
	medalFor,
	pressPosition,
	pressRect,
	recordGhost,
	type Action,
	type Ghost,
	type Medal,
	type Pose
} from './sim.ts';

export type Mode = 'demo' | 'race' | 'fallen' | 'result';
export type Result = { medal: Medal; seconds: number; ghost: number; acorn: boolean };
export type Hooks = {
	mode: (mode: Mode, result?: Result) => void;
	/** The move that is due now, or `null` */
	cue: (action: Action | null) => void;
	/** Race clock and gap to the ghost in seconds (positive: behind) */
	clock: (seconds: number, gap: number) => void;
};

/** Atlas order of scripts/game-art.mjs */
const FRAMES: Pose[] = ['run_contact', 'run_passing', 'run_flight', 'hop', 'rise', 'open_level', 'float', 'land_fold', 'slide_low', 'dash', 'finished', 'dead'];
const COLUMNS = 4;
/** Size and feet pivot of a frame in world units */
const SPRITE = { width: 192, height: 144, pivotX: 120, pivotY: 132 };

/** The part of the world that is always visible, in world units */
const VIEW_WIDTH = 600;
const VIEW_HEIGHT = 470;
/** The demo runner trails the ghost by this many ticks */
const DEMO_DELAY = 27;

type Images = Record<'acorn' | 'beam' | 'blade' | 'danger' | 'flag' | 'ghost' | 'room' | 'spike' | 'squirrel', ImageBitmap>;

let loading: Promise<Images> | undefined;

function loadImages(): Promise<Images> {
	const urls = {
		acorn: acornUrl,
		beam: beamUrl,
		blade: bladeUrl,
		danger: dangerUrl,
		flag: flagUrl,
		ghost: ghostUrl,
		room: roomUrl,
		spike: spikeUrl,
		squirrel: squirrelUrl
	};
	loading ??= Promise.all(
		Object.entries(urls).map(async ([key, url]) => {
			const response = await fetch(url);
			if (!response.ok) throw new Error(`${url}: ${response.status}`);
			// Decoded off the main thread and kept decoded, so the first frames do not stutter
			return [key, await createImageBitmap(await response.blob())] as const;
		})
	).then((entries) => Object.fromEntries(entries) as Images);
	// A failed download must not block the next try
	loading.catch(() => (loading = undefined));
	return loading;
}

type Dust = { x: number; y: number; vx: number; vy: number; age: number; life: number; size: number; gold: boolean };

export async function createSprint(canvas: HTMLCanvasElement, hooks: Hooks, calm: boolean) {
	const images = await loadImages();
	return new Sprint(canvas, images, recordGhost(), hooks, calm);
}

export class Sprint {
	private context: CanvasRenderingContext2D;
	private mode: Mode = 'demo';
	private runner = new Runner();
	private pilot = new Pilot();
	private delay = DEMO_DELAY;
	/** Race time in ticks since the start, also the ghost's clock */
	private clock = 0;
	private previous = { x: 0, y: LOW, clock: 0 };
	private queue: Action[] = [];
	private rate = 1;
	private accumulator = 0;
	private last = 0;
	private frame = 0;
	private modeSince = 0;
	private cue: Action | null = null;
	/** Cues the player has already mastered: no more slow motion there */
	private learned = new Set<number>();
	private cueDone = new Set<number>();
	private dust: Dust[] = [];
	private cameraY = 0;
	/** 0 = demo framing (further away and lower, the heading stands above it), 1 = race framing */
	private zoom = 0;
	private shake = 0;
	private width = 0;
	private height = 0;
	private ratio = 1;
	private observer: ResizeObserver;

	constructor(
		private canvas: HTMLCanvasElement,
		private images: Images,
		private ghost: Ghost,
		private hooks: Hooks,
		/** Reduced motion: no demo loop, no slow motion zoom, shake or streaks */
		private calm: boolean
	) {
		this.context = canvas.getContext('2d', { alpha: false })!;
		this.observer = new ResizeObserver(() => {
			this.resize();
			this.draw();
		});
		this.observer.observe(canvas);
		this.resize();
		this.demo();
		this.draw();
	}

	private resize() {
		this.ratio = Math.min(devicePixelRatio || 1, 2);
		this.width = this.canvas.clientWidth;
		this.height = this.canvas.clientHeight;
		this.canvas.width = Math.round(this.width * this.ratio);
		this.canvas.height = Math.round(this.height * this.ratio);
	}

	get running() {
		return this.frame !== 0;
	}

	play() {
		if (this.frame) return;
		this.last = performance.now();
		this.frame = requestAnimationFrame(this.loop);
	}

	pause() {
		cancelAnimationFrame(this.frame);
		this.frame = 0;
		if (this.mode !== 'demo') return;
		// Back from a race straight into a standing demo: show it, not the last frame of the race
		this.zoom = 0;
		this.draw();
	}

	destroy() {
		this.pause();
		this.observer.disconnect();
	}

	demo() {
		this.reset(DEMO_DELAY);
		this.setMode('demo');
		if (!this.calm) return;
		// A telling still: squirrel and ghost on the run towards the saw
		while (this.runner.x < 1960) this.tick();
		this.previous = { x: this.runner.x, y: this.runner.y, clock: this.clock };
		this.setCue(null);
	}

	race() {
		this.reset(0);
		this.setMode('race');
		this.play();
	}

	act(action: Action) {
		if (this.mode === 'race') this.queue.push(action);
	}

	private reset(delay: number) {
		this.runner = new Runner();
		this.pilot = new Pilot();
		this.delay = delay;
		this.clock = 0;
		this.previous = { x: 0, y: LOW, clock: 0 };
		this.queue = [];
		this.accumulator = 0;
		this.rate = 1;
		this.dust = [];
		this.cueDone.clear();
		this.setCue(null);
	}

	private setMode(mode: Mode, result?: Result) {
		this.mode = mode;
		this.modeSince = 0;
		this.hooks.mode(mode, result);
	}

	private setCue(cue: Action | null) {
		if (cue === this.cue) return;
		this.cue = cue;
		this.hooks.cue(cue);
	}

	private loop = (now: number) => {
		this.frame = requestAnimationFrame(this.loop);
		// A background tab resumes where it stopped instead of fast forwarding
		const delta = Math.min((now - this.last) / 1000, 0.05);
		this.last = now;
		this.modeSince += delta;
		this.update(delta);
		this.draw();
	};

	private update(delta: number) {
		const { mode, runner } = this;
		if (mode === 'fallen' && this.modeSince > 0.75) return this.race();
		if (mode === 'demo' && !runner.active && this.modeSince > 0 && this.clock > this.ghost.frames.length + 260) return this.demo();

		const target = this.slowdown();
		this.rate += (target - this.rate) * Math.min(1, delta * 14);
		this.zoom += ((mode === 'demo' ? 0 : 1) - this.zoom) * Math.min(1, delta * 5);
		this.accumulator += delta * this.rate;
		while (this.accumulator >= DT) {
			this.accumulator -= DT;
			this.previous = { x: this.runner.x, y: this.runner.y, clock: this.clock };
			this.tick();
			if (this.mode !== mode) break;
		}

		for (const speck of this.dust) {
			speck.age += delta * this.rate;
			speck.x += speck.vx * delta * this.rate;
			speck.y += speck.vy * delta * this.rate;
			speck.vy += 90 * delta * this.rate;
		}
		this.dust = this.dust.filter((speck) => speck.age < speck.life);
		this.shake = Math.max(0, this.shake - delta * 4);
		const lift = Math.min(0, runner.y - 330);
		this.cameraY += (lift - this.cameraY) * Math.min(1, delta * 6);
		if (this.mode === 'race') this.hooks.clock(this.clock * DT, this.gap());
	}

	/** Time crawls at a new obstacle until its move is made, so the first run already works */
	private slowdown() {
		if (!this.cue || this.calm) return 1;
		if (this.mode === 'demo') return 0.55;
		const index = this.cueIndex();
		return this.mode === 'race' && index >= 0 && !this.learned.has(index) ? 0.2 : 1;
	}

	private cueIndex() {
		// The demo announces a move early, to be read. In the race the prompt means "now", an earlier move would fall short.
		const lead = this.mode === 'demo' ? 110 : 0;
		return CUES.findIndex((cue, index) => this.runner.x >= cue.from - lead && this.runner.x <= cue.to && !this.cueDone.has(index));
	}

	private tick() {
		const { runner, mode } = this;
		if (mode === 'fallen') return;
		this.clock += 1;
		// After the finish only the ghost runs on, in case you beat it to the flag
		if (mode === 'result' || this.clock <= this.delay) return;

		const actions = mode === 'demo' ? this.pilot.actions(runner) : this.queue;
		this.queue = [];
		const index = this.cueIndex();
		if (index >= 0 && actions.includes(CUES[index].action)) {
			this.cueDone.add(index);
			this.learned.add(index);
		}
		runner.step(actions);
		for (const event of runner.drain()) this.react(event);
		const cue = runner.active ? this.cueIndex() : -1;
		this.setCue(cue < 0 ? null : CUES[cue].action);
	}

	private react(event: string) {
		const { x, y } = this.runner;
		if (event === 'land') this.puff(x, y, 7);
		else if (event === 'hop' || event === 'leap' || event === 'brake') this.puff(x - 10, y, 5);
		else if (event === 'dash') this.puff(x - 30, y, 9);
		else if (event === 'acorn') this.puff(TRACK.acorn.x, TRACK.acorn.y, 14, true);
		if (this.mode !== 'race') return;
		if (event === 'fall') {
			this.shake = this.calm ? 0 : 1;
			this.puff(x, Math.min(y, 640), 14);
			this.setMode('fallen');
		} else if (event === 'finish') {
			const seconds = this.runner.finishTick * DT;
			this.puff(x, y, 18, true);
			this.setMode('result', { medal: medalFor(seconds, this.ghost.seconds), seconds, ghost: this.ghost.seconds, acorn: this.runner.hasAcorn });
		}
	}

	private puff(x: number, y: number, count: number, gold = false) {
		if (this.calm) return;
		for (let i = 0; i < count; i++) {
			const angle = gold ? Math.random() * Math.PI * 2 : -Math.PI * (0.15 + Math.random() * 0.8);
			const speed = 30 + Math.random() * (gold ? 170 : 90);
			this.dust.push({
				x: x + (Math.random() - 0.5) * 30,
				y: y - Math.random() * 6,
				vx: Math.cos(angle) * speed - (gold ? 0 : 30),
				vy: Math.sin(angle) * speed,
				age: 0,
				life: 0.35 + Math.random() * 0.45,
				size: 2 + Math.random() * 4,
				gold
			});
		}
	}

	/** Seconds behind (+) or ahead (−) of the ghost at the runner's place */
	private gap() {
		const { frames, seconds } = this.ghost;
		let low = 0;
		let high = frames.length - 1;
		while (low < high) {
			const middle = (low + high) >> 1;
			if (frames[middle].x < this.runner.x) low = middle + 1;
			else high = middle;
		}
		return this.clock * DT - Math.min(low * DT, seconds);
	}

	// ------------------------------------------------------------------------------------------------------------- drawing

	private draw() {
		const { context: c, width, height, ratio, runner } = this;
		if (!width || !height) return;
		const alpha = this.running ? Math.min(1, this.accumulator / DT) : 1;
		const x = this.previous.x + (runner.x - this.previous.x) * alpha;
		const y = this.previous.y + (runner.y - this.previous.y) * alpha;

		const portrait = height > width;
		const full = Math.min(width / VIEW_WIDTH, height / VIEW_HEIGHT);
		const away = portrait ? 0.92 : 0.72;
		const scale = full * (away + (1 - away) * this.zoom);
		const viewWidth = width / scale;
		const jolt = this.shake > 0 ? Math.sin(this.shake * 40) * this.shake * 7 : 0;
		const cameraX = Math.min(x - Math.max(140, viewWidth * 0.25), TRACK.finish - viewWidth * 0.55) + jolt;
		// The low beam sits at a fixed height of the screen; high leaps pull the camera up a little
		const [distant, close] = portrait ? [0.74, 0.6] : [0.86, 0.82];
		const floor = height * (distant + (close - distant) * this.zoom);

		c.setTransform(ratio, 0, 0, ratio, 0, 0);
		this.drawRoom(cameraX, full);
		c.setTransform(ratio * scale, 0, 0, ratio * scale, -cameraX * scale * ratio, (floor - (LOW + this.cameraY) * scale) * ratio);

		const from = cameraX - 60;
		const to = cameraX + viewWidth + 60;
		this.drawTrack(from, to);
		this.drawGhost(alpha);
		this.drawRunner(x, y);
		this.drawDust();
	}

	private drawRoom(cameraX: number, scale: number) {
		const { context: c, images, width, height } = this;
		const drawHeight = Math.max(height, 720 * scale * 0.9);
		const drawWidth = (drawHeight * 2560) / 720;
		const top = Math.min(0, (height - drawHeight) * 0.6);
		let left = -((cameraX * scale * 0.35 + drawWidth * 0.02) % drawWidth);
		if (left > 0) left -= drawWidth;
		for (; left < width; left += drawWidth) c.drawImage(images.room, left, top, drawWidth + 1, drawHeight);
		// Golden dust hanging in the light
		if (this.calm) return;
		c.fillStyle = '#ffe08a';
		const time = performance.now() / 1000;
		for (let i = 0; i < 26; i++) {
			const drift = (i * 137.5 + time * (6 + (i % 5) * 3) - cameraX * scale * (0.4 + (i % 4) * 0.12)) % (width + 40);
			const rise = (i * 71.3 + Math.sin(time * 0.6 + i) * 14) % height;
			c.globalAlpha = 0.12 + 0.22 * Math.abs(Math.sin(time * 0.8 + i * 1.7));
			c.fillRect(drift < 0 ? drift + width + 40 : drift, rise < 0 ? rise + height : rise, 1.6 + (i % 3), 1.6 + (i % 3));
		}
		c.globalAlpha = 1;
	}

	private drawTrack(from: number, to: number) {
		const { context: c, images, runner } = this;
		const visible = (x: number, reach: number) => x + reach > from && x - reach < to;

		const { saw, overhang, press, acorn } = TRACK;
		if (visible(saw.x, 90)) {
			c.save();
			c.translate(saw.x, saw.y);
			c.rotate(this.calm ? 0.3 : performance.now() / 90);
			c.drawImage(images.blade, -saw.radius - 4, -saw.radius - 4, saw.radius * 2 + 8, saw.radius * 2 + 8);
			c.restore();
		}

		if (visible(overhang.x, 60)) this.drawBlock(overhang.x, overhang.y - overhang.clearance, overhang.width, overhang.height);
		if (visible(press.x, 60)) {
			const seconds = this.mode === 'demo' || this.mode === 'race' || this.mode === 'fallen' ? runner.pressSeconds : 9;
			// Trembles before it falls
			const tremble = seconds > 0.45 && seconds < press.closing && !this.calm ? Math.sin(seconds * 90) * 2 : 0;
			const rect = pressRect(pressPosition(seconds));
			this.drawBlock(press.x + tremble, rect.y + rect.height, press.width, press.height);
		}

		for (const span of TRACK.spans) {
			const left = Math.max(span.from, Math.floor(from / 214) * 214);
			const right = Math.min(span.to, to);
			if (right <= left) continue;
			c.save();
			c.beginPath();
			c.rect(left, span.y - 4, right - left, BEAM_DEPTH + 40);
			c.clip();
			c.fillStyle = 'rgb(0 0 0 / 0.28)';
			c.fillRect(left, span.y + BEAM_DEPTH, right - left, 7);
			for (let x = Math.floor(left / 212) * 212; x < right; x += 212) c.drawImage(images.beam, x, span.y - 1, 213, BEAM_DEPTH + 1);
			c.fillStyle = 'rgb(255 214 120 / 0.55)';
			c.fillRect(left, span.y - 0.5, right - left, 1.8);
			c.restore();
			c.fillStyle = '#20140b';
			if (span.from > from) c.fillRect(span.from, span.y, 4, BEAM_DEPTH);
			if (span.to < to) c.fillRect(span.to - 4, span.y, 4, BEAM_DEPTH);
		}

		for (const spike of TRACK.spikes) if (visible(spike.x, 40)) c.drawImage(images.spike, spike.x - 15, spike.y - 30, 30, 32);

		if (!runner.hasAcorn && visible(acorn.x, 40)) {
			const bob = this.calm ? 0 : Math.sin(performance.now() / 320) * 4;
			this.glow(acorn.x, acorn.y + bob, 46, 0.4);
			c.drawImage(images.acorn, acorn.x - 19, acorn.y - 19 + bob, 38, 38);
		}
		if (visible(TRACK.finish, 260)) {
			this.glow(TRACK.finish + 40, LOW - 110, 170, 0.35);
			c.drawImage(images.flag, TRACK.finish - 6, LOW - 186, 163, 187);
		}
	}

	/** A red hazard block hanging from the rafters, `bottom` is its lower edge */
	private drawBlock(x: number, bottom: number, width: number, height: number) {
		const { context: c, images } = this;
		c.fillStyle = '#1b120a';
		c.fillRect(x - 7, bottom - 1400, 14, 1400 - height + 4);
		c.fillStyle = '#4b3420';
		c.fillRect(x - 4, bottom - 1400, 3, 1400 - height + 4);
		c.save();
		c.translate(x, bottom - height / 2);
		c.rotate(Math.PI / 2);
		c.drawImage(images.danger, -height / 2, -width / 2, height, width);
		c.restore();
		c.fillStyle = 'rgb(255 190 120 / 0.55)';
		c.fillRect(x - width / 2 + 2, bottom - 2.5, width - 4, 2.5);
	}

	private glow(x: number, y: number, radius: number, strength: number) {
		const { context: c } = this;
		const gradient = c.createRadialGradient(x, y, 0, x, y, radius);
		gradient.addColorStop(0, `rgb(255 208 110 / ${strength})`);
		gradient.addColorStop(1, 'rgb(255 208 110 / 0)');
		c.fillStyle = gradient;
		c.fillRect(x - radius, y - radius, radius * 2, radius * 2);
	}

	private drawSprite(image: ImageBitmap | HTMLImageElement, pose: Pose, x: number, y: number, angle = 0, shear = 0) {
		const { context: c } = this;
		const index = FRAMES.indexOf(pose);
		const frameWidth = image.width / COLUMNS;
		const frameHeight = frameWidth * 0.75;
		c.save();
		c.translate(x, y + 2);
		if (angle) c.rotate(angle);
		if (shear) c.transform(1, 0, shear, 1, 0, 0);
		c.drawImage(
			image,
			(index % COLUMNS) * frameWidth,
			Math.floor(index / COLUMNS) * frameHeight,
			frameWidth,
			frameHeight,
			-SPRITE.pivotX,
			-SPRITE.pivotY,
			SPRITE.width,
			SPRITE.height
		);
		c.restore();
	}

	private drawGhost(alpha: number) {
		const { frames } = this.ghost;
		const time = this.previous.clock + (this.clock - this.previous.clock) * alpha;
		const index = Math.min(Math.floor(time), frames.length - 1);
		const frame = frames[index];
		const next = frames[Math.min(index + 1, frames.length - 1)];
		const part = index === frames.length - 1 ? 0 : time - index;
		// At the flag the ghost trots on a little, so both fit side by side
		const past = Math.max(0, time - frames.length);
		const x = frame.x + (next.x - frame.x) * part + Math.min(92, past * 2.4);
		const y = frame.y + (next.y - frame.y) * part;
		const pose = past > 0 && past < 38 ? (past % 26 < 13 ? 'run_passing' : 'run_contact') : frame.pose;
		this.glow(x - 8, y - 34, 92, 0.34);
		this.context.globalAlpha = 0.86;
		this.drawSprite(this.images.ghost, pose, x, y);
		this.context.globalAlpha = 1;
	}

	private drawRunner(x: number, y: number) {
		const { runner, images, context: c } = this;
		const pose = runner.pose();
		const falling = runner.state === 'fall';
		const angle = falling ? 0.14 : 0;
		const shear = runner.dashing ? 0.12 : runner.braking && runner.grounded ? -0.1 : 0;
		// Warm backlight, so the black fur stands out against the dark timber
		this.glow(x - 6, y - 32, 84, 0.2);
		if (runner.dashing && !this.calm) {
			for (let i = 3; i >= 1; i--) {
				c.globalAlpha = 0.13 * (4 - i);
				this.drawSprite(images.squirrel, pose, x - i * 26, y, angle, shear);
			}
			c.globalAlpha = 1;
			c.fillStyle = 'rgb(255 224 138 / 0.5)';
			for (let i = 0; i < 5; i++) c.fillRect(x - 210 - ((i * 53 + this.clock * 9) % 120), y - 12 - i * 15, 70 + i * 9, 1.6);
		}
		this.drawSprite(images.squirrel, pose, x, y, angle, shear);
	}

	private drawDust() {
		const { context: c } = this;
		for (const speck of this.dust) {
			c.globalAlpha = (1 - speck.age / speck.life) * (speck.gold ? 0.95 : 0.5);
			c.fillStyle = speck.gold ? '#ffd76a' : '#d9b98a';
			c.beginPath();
			c.arc(speck.x, speck.y, speck.size * (speck.gold ? 0.8 : 1 + speck.age), 0, Math.PI * 2);
			c.fill();
		}
		c.globalAlpha = 1;
	}
}
