/**
 * Simulation of the landing page sprint: one short track in the style of The Mill. Deterministic, 120 ticks per second, no
 * DOM. The movement numbers are the game's own (D:/repos/dash/game/player/runner.gd, `spring-120-r5`), so a hop, a leap and
 * a dash feel like they do in the app. The track itself exists only on this website.
 *
 * World units are the game's 1280×720 reference pixels, y points down, a runner's position is the point between its feet.
 */
export type Action = 'hop' | 'leap' | 'slide' | 'dash' | 'brake';

export const DT = 1 / 120;
const GRAVITY = 2000;
const CRUISE = 320;
const DASH_SPEED = 780;
const BRAKE_SPEED = 129.6;
const HOP_SPEED = 630;
const HOP_GRAVITY = 1800;
const LEAP_SPEED = 980;
const FLOAT_GRAVITY = 700;
const FLOAT_MAX_SPEED = 220;
const DROP_SPEED = 700;
const DASH_TICKS = 48;
const DASH_COOLDOWN_TICKS = 288;
const BRAKE_TICKS = 72;
const BRAKE_COOLDOWN_TICKS = 108;
const SLIDE_TICKS = 51;
const COYOTE_TICKS = 9;
const BUFFER_TICKS = 12;
/** One stride per this many units, as in the game */
const STRIDE = 320 / 2.4;

/** Beam heights and thickness */
export const LOW = 580;
export const MID = 400;
export const BEAM_DEPTH = 28;
const HALF_WIDTH = 21;
const HEIGHT = 32;
const SLIDE_HALF_WIDTH = 24;
const SLIDE_HEIGHT = 16;

export type Span = { y: number; from: number; to: number };
export type Rect = { x: number; y: number; width: number; height: number };

export const TRACK = {
	finish: 6060,
	spans: [
		{ y: LOW, from: -1400, to: 1500 },
		{ y: LOW, from: 1660, to: 2900 },
		{ y: MID, from: 2400, to: 4860 },
		{ y: LOW, from: 4700, to: 8000 }
	] satisfies Span[],
	spikes: [
		{ x: 760, y: LOW },
		{ x: 5420, y: LOW }
	],
	saw: { x: 2580, y: LOW - 18, radius: 66 },
	acorn: { x: 2745, y: MID - 66 },
	/** Hangs so low that only a slide fits under it */
	overhang: { x: 3120, y: MID, width: 60, height: 190, clearance: 22 },
	/** Slams down a fixed time after the runner passes `trigger`: too early at cruise speed, open again after a brake */
	press: { x: 4520, y: MID, width: 72, height: 190, trigger: 4100, closing: 0.88, closed: 0.95, opening: 1.4, open: 1.5, clearance: 118 }
} as const;

/** Where a move is due. The prompt appears between `from` and `to` until the move is made. */
export const CUES: { action: Action; from: number; to: number }[] = [
	{ action: 'hop', from: 595, to: 712 },
	{ action: 'hop', from: 1420, to: 1522 },
	{ action: 'leap', from: 2130, to: 2300 },
	{ action: 'slide', from: 2955, to: 3058 },
	{ action: 'dash', from: 3400, to: 3640 },
	{ action: 'brake', from: 4125, to: 4380 },
	{ action: 'hop', from: 5262, to: 5376 }
];

/** The golden ghost's line: position → move */
const PILOT: { x: number; action: Action }[] = [
	{ x: 40, action: 'dash' },
	{ x: 655, action: 'hop' },
	{ x: 1455, action: 'hop' },
	{ x: 1700, action: 'dash' },
	{ x: 2235, action: 'leap' },
	{ x: 3000, action: 'slide' },
	{ x: 3400, action: 'dash' },
	{ x: 4170, action: 'brake' },
	{ x: 4900, action: 'dash' },
	{ x: 5310, action: 'hop' }
];

export type Pose = 'run_contact' | 'run_passing' | 'run_flight' | 'hop' | 'rise' | 'open_level' | 'float' | 'land_fold' | 'slide_low' | 'dash' | 'finished' | 'dead';
export type RunnerEvent = Action | 'land' | 'drop' | 'fall' | 'acorn' | 'finish';

type State = 'run' | 'hop' | 'rise' | 'fall' | 'slide' | 'dead' | 'finished';

/** 0 = press fully open, 1 = on the beam */
export function pressPosition(seconds: number) {
	const { closing, closed, opening, open } = TRACK.press;
	if (seconds <= closing || seconds >= open) return 0;
	if (seconds < closed) return ((seconds - closing) / (closed - closing)) ** 2;
	if (seconds <= opening) return 1;
	return 1 - (seconds - opening) / (open - opening);
}

export function pressRect(position: number): Rect {
	const { x, y, width, height, clearance } = TRACK.press;
	return { x: x - width / 2, y: y - clearance * (1 - position) - height, width, height };
}

const overlaps = (a: Rect, b: Rect, slack = 0) =>
	a.x + a.width > b.x + slack && a.x < b.x + b.width - slack && a.y + a.height > b.y + slack && a.y < b.y + b.height - slack;

export class Runner {
	tick = 0;
	x = 0;
	y = LOW;
	vy = 0;
	state: State = 'run';
	grounded = true;
	/** Tick at which the runner crossed the finish line, with the fraction of the last tick */
	finishTick = Infinity;
	hasAcorn = false;
	/** Tick at which the runner passed the press trigger */
	pressTick = Infinity;
	/** Collects what happened since the last call to `drain` */
	private events: RunnerEvent[] = [];
	private stride = 0;
	private dashEnd = -1;
	private dashReady = 0;
	private brakeEnd = -1;
	private brakeReady = 0;
	private slideEnd = -1;
	private landedAt = -100;
	private coyoteEnd = -1;
	private jumpUsed = false;
	private buffered: Action | null = null;
	private bufferEnd = -1;

	get alive() {
		return this.state !== 'dead';
	}

	get active() {
		return this.state !== 'dead' && this.state !== 'finished';
	}

	get dashing() {
		return this.tick < this.dashEnd;
	}

	get braking() {
		return this.tick < this.brakeEnd;
	}

	get canDash() {
		return this.tick >= this.dashReady;
	}

	get pressSeconds() {
		return (this.tick - this.pressTick) * DT;
	}

	drain() {
		const events = this.events;
		this.events = [];
		return events;
	}

	private get halfWidth() {
		return this.state === 'slide' ? SLIDE_HALF_WIDTH : HALF_WIDTH;
	}

	private body(height = this.state === 'slide' ? SLIDE_HEIGHT : HEIGHT): Rect {
		return { x: this.x - this.halfWidth, y: this.y - height, width: this.halfWidth * 2, height };
	}

	private support(y = this.y) {
		return TRACK.spans.find((span) => Math.abs(span.y - y) < 0.01 && this.x + this.halfWidth > span.from && this.x - this.halfWidth < span.to);
	}

	private standingClear() {
		const { x, y, width, height, clearance } = TRACK.overhang;
		return !overlaps(this.body(HEIGHT), { x: x - width / 2, y: y - clearance - height, width, height });
	}

	step(actions: readonly Action[]) {
		if (!this.active) {
			this.tick += 1;
			return;
		}

		if (this.grounded && !this.support()) {
			this.grounded = false;
			this.coyoteEnd = this.jumpUsed ? -1 : this.tick + COYOTE_TICKS;
			this.state = 'fall';
		}
		if (this.state === 'slide' && this.tick >= this.slideEnd && this.standingClear()) this.state = 'run';
		if (this.grounded && this.buffered && this.tick <= this.bufferEnd) {
			const action = this.buffered;
			this.buffered = null;
			this.vertical(action);
		}
		for (const action of actions) {
			if (action === 'dash') this.dash();
			else if (action === 'brake') this.brake();
			else this.vertical(action);
		}

		const speed = this.braking ? BRAKE_SPEED : this.dashing ? DASH_SPEED : CRUISE;
		const fromX = this.x;
		const fromY = this.y;
		this.x += speed * DT;
		this.stride += (speed * DT) / STRIDE;
		if (!this.grounded) this.fly();

		if (fromX < TRACK.press.trigger && this.x >= TRACK.press.trigger) this.pressTick = this.tick;
		this.collide(fromY);
		this.tick += 1;

		if (this.active && this.x >= TRACK.finish) {
			this.finishTick = this.tick - (this.x - TRACK.finish) / (speed * DT);
			this.state = 'finished';
			this.events.push('finish');
		}
	}

	private fly() {
		let gravity = GRAVITY;
		if (this.state === 'hop') gravity = HOP_GRAVITY;
		else if (this.state === 'rise' && this.vy >= 0) gravity = Math.min(FLOAT_GRAVITY, Math.max(0, (FLOAT_MAX_SPEED - this.vy) / DT));
		this.y += this.vy * DT + 0.5 * gravity * DT * DT;
		this.vy += gravity * DT;
	}

	private vertical(action: Action) {
		if (action === 'slide') {
			if (this.grounded) {
				if (this.state === 'slide') return;
				this.state = 'slide';
				this.slideEnd = this.tick + SLIDE_TICKS;
				// Unlike in the game, a slide also ends a dash here, so a dash can never swallow the move
				this.dashEnd = this.tick;
				this.events.push('slide');
			} else {
				this.vy = Math.max(this.vy, DROP_SPEED);
				this.state = 'fall';
				this.buffered = 'slide';
				this.bufferEnd = this.tick + BUFFER_TICKS;
				this.events.push('drop');
			}
			return;
		}
		if (this.state === 'slide' && !this.standingClear()) return;
		if (!this.jumpUsed && (this.grounded || this.tick <= this.coyoteEnd)) {
			this.vy = action === 'leap' ? -LEAP_SPEED : -HOP_SPEED;
			this.state = action === 'leap' ? 'rise' : 'hop';
			this.grounded = false;
			this.jumpUsed = true;
			this.events.push(action);
		} else {
			this.buffered = action;
			this.bufferEnd = this.tick + BUFFER_TICKS;
		}
	}

	private dash() {
		if (this.state === 'slide' || this.tick < this.dashReady || this.braking) return;
		this.dashEnd = this.tick + DASH_TICKS;
		this.dashReady = this.tick + DASH_COOLDOWN_TICKS;
		this.events.push('dash');
	}

	private brake() {
		if (this.tick < this.brakeReady) return;
		this.dashEnd = this.tick;
		this.brakeEnd = this.tick + BRAKE_TICKS;
		this.brakeReady = this.tick + BRAKE_COOLDOWN_TICKS;
		this.events.push('brake');
	}

	private land(y: number) {
		if (this.state === 'rise' || this.vy > 500) this.landedAt = this.tick;
		this.y = y;
		this.vy = 0;
		this.grounded = true;
		this.jumpUsed = false;
		this.state = 'run';
		this.events.push('land');
	}

	private die() {
		this.state = 'dead';
		this.events.push('fall');
	}

	private collide(fromY: number) {
		if (!this.grounded) {
			for (const span of TRACK.spans) {
				if (this.x + this.halfWidth <= span.from || this.x - this.halfWidth >= span.to) continue;
				if (this.vy >= 0 && fromY <= span.y + 0.01 && this.y >= span.y) {
					this.land(span.y);
					break;
				}
				const underside = span.y + BEAM_DEPTH;
				if (this.y > span.y && this.y - HEIGHT < underside) {
					if (this.vy < 0 && fromY - HEIGHT >= underside - 0.01) {
						// Head against a beam: the leap ends here
						this.y = underside + HEIGHT;
						this.vy = 0;
						this.state = 'fall';
					} else if (this.y - span.y <= 16) {
						// A near miss at the edge still counts as a landing
						this.land(span.y);
						break;
					} else {
						return this.die();
					}
				}
			}
		}
		if (this.y > 800) return this.die();

		const body = this.body();
		if (TRACK.spikes.some((spike) => overlaps(body, { x: spike.x - 12, y: spike.y - 20, width: 24, height: 20 }, 2))) return this.die();

		const { saw, acorn, overhang } = TRACK;
		const nearestX = Math.max(body.x, Math.min(saw.x, body.x + body.width));
		const nearestY = Math.max(body.y, Math.min(saw.y, body.y + body.height));
		if ((nearestX - saw.x) ** 2 + (nearestY - saw.y) ** 2 < (saw.radius - 6) ** 2) return this.die();

		const roof = { x: overhang.x - overhang.width / 2, y: overhang.y - overhang.clearance - overhang.height, width: overhang.width, height: overhang.height };
		if (overlaps(body, roof, 3)) return this.die();
		if (overlaps(body, pressRect(pressPosition(this.pressSeconds)), 3)) return this.die();

		if (!this.hasAcorn && overlaps(body, { x: acorn.x - 26, y: acorn.y - 26, width: 52, height: 52 })) {
			this.hasAcorn = true;
			this.events.push('acorn');
		}
	}

	pose(): Pose {
		switch (this.state) {
			case 'dead':
				return 'dead';
			case 'finished':
				return 'finished';
			case 'slide':
				return 'slide_low';
			case 'hop':
			case 'fall':
				return 'hop';
			case 'rise':
				return this.vy < -260 ? 'rise' : this.vy < 60 ? 'open_level' : 'float';
		}
		if (this.dashing) return 'dash';
		if (this.tick - this.landedAt < 14) return 'land_fold';
		// Contact, passing, flight, as in squirrel_painter.gd
		const cycle = this.stride % 1;
		return cycle < 0.24 || cycle >= 0.82 ? 'run_contact' : cycle < 0.48 ? 'run_passing' : 'run_flight';
	}
}

/** Follows the pilot's line */
export class Pilot {
	private next = 0;

	actions(runner: Runner): Action[] {
		const actions: Action[] = [];
		while (this.next < PILOT.length && runner.x >= PILOT[this.next].x) actions.push(PILOT[this.next++].action);
		return actions;
	}
}

export type GhostFrame = { x: number; y: number; pose: Pose };
export type Ghost = { frames: GhostFrame[]; seconds: number };

/** The golden ghost: the pilot's run, recorded once */
export function recordGhost(): Ghost {
	const runner = new Runner();
	const pilot = new Pilot();
	const frames: GhostFrame[] = [];
	while (runner.active && runner.tick < 120 * 60) {
		frames.push({ x: runner.x, y: runner.y, pose: runner.pose() });
		runner.step(pilot.actions(runner));
	}
	if (runner.state !== 'finished') throw new Error(`the ghost fell at ${Math.round(runner.x)}`);
	frames.push({ x: runner.x, y: runner.y, pose: 'finished' });
	return { frames, seconds: runner.finishTick * DT };
}

export type Medal = 'gold' | 'silver' | 'bronze';

export const medalFor = (seconds: number, ghost: number): Medal => (seconds <= ghost + 0.005 ? 'gold' : seconds <= ghost + 1.9 ? 'silver' : 'bronze');
