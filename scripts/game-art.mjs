// Builds the landing page's game assets from the game repo (D:/repos/dash). Run again after the game's art changes:
//   node scripts/game-art.mjs
//
// - src/lib/assets/sprint/   sprite atlases and props of the playable sprint (src/lib/sprint/)
// - src/lib/assets/courses/  the 40 course paintings, named <world>-<slot>.webp in catalog order
// - src/lib/assets/sprites/  medals and single poses used on the page
import { mkdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const GAME = 'D:/repos/dash/game/';
const ART = `${GAME}art/painted/`;
const out = (name) => fileURLToPath(new URL(`../src/lib/assets/${name}`, import.meta.url));
for (const dir of ['sprint', 'courses']) mkdirSync(out(dir), { recursive: true });

// Atlas order = FRAMES in src/lib/sprint/view.ts. Every frame is a 384×288 canvas sharing one feet pivot (240, 264).
const FRAMES = ['run_contact', 'run_passing', 'run_flight', 'hop', 'rise', 'open_level', 'float', 'land_fold', 'slide_low', 'dash', 'finished', 'dead'];
const COLUMNS = 4;

async function atlas(name, width, frame) {
	const height = width * 0.75;
	const cells = await Promise.all(
		FRAMES.map(async (id, index) => ({ input: await frame(id, width, height), left: (index % COLUMNS) * width, top: Math.floor(index / COLUMNS) * height }))
	);
	await sharp({ create: { width: width * COLUMNS, height: height * Math.ceil(FRAMES.length / COLUMNS), channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
		.composite(cells)
		.webp({ quality: 86, alphaQuality: 90, effort: 6 })
		.toFile(out(`sprint/${name}.webp`));
}

const layer = (file, width, height, tint) => {
	const image = sharp(`${ART}character/${file}.png`).resize(width, height, { kernel: 'lanczos3' });
	return (tint ? image.linear(tint, [0, 0, 0, 0]) : image).png().toBuffer();
};

await atlas('squirrel', 384, (id, w, h) => layer(id, w, h));
// The ghost as the game draws it (squirrel_painter.gd): dark outline, luminance body tinted with the ghost gold, bright rim
await atlas('ghost', 288, async (id, w, h) => {
	const [outline, body, rim] = await Promise.all([
		layer(`${id}_outline`, w, h, [0.42, 0.3, 0.12, 0.9]),
		layer(`${id}_ghost`, w, h, [1, 0.82, 0.42, 1]),
		layer(`${id}_rim`, w, h, [1, 0.93, 0.66, 1])
	]);
	return sharp(outline)
		.composite([{ input: body }, { input: rim }])
		.png()
		.toBuffer();
});

const prop = (from, to, resize, quality = 86) =>
	sharp(`${ART}${from}.png`)
		.resize(resize)
		.webp({ quality, alphaQuality: 90, effort: 6 })
		.toFile(out(`sprint/${to}.webp`));

await Promise.all([
	prop('mill_rooms_v2/cutting', 'room', { width: 2560 }, 74),
	prop('mill/beam_repeat', 'beam', { height: 112 }),
	prop('mill/danger', 'danger', { width: 480 }),
	prop('mill/flag', 'flag', { height: 400 }),
	prop('mill/spike', 'spike', { height: 101 }),
	prop('saw/blade', 'blade', { width: 360 }),
	prop('acorn/acorn', 'acorn', { width: 144 })
]);

// Course paintings: 1280×549 with rounded, transparent corners. A 16:9 crop from the middle has none.
const catalog = readFileSync(`${GAME}presentation/course_catalog.gd`, 'utf8');
const files = [...catalog.matchAll(/"thumbnail":"res:\/\/game\/art\/painted\/menu\/courses\/(\w+)\.png"/g)].map((match) => match[1]);
if (files.length !== 40) throw new Error(`expected 40 courses, found ${files.length}`);
const WORLDS = ['mill', 'kitewoods', 'frostwell', 'bloomworks', 'citadel'];
await Promise.all(
	files.map((file, index) =>
		sharp(`${ART}menu/courses/${file}.png`)
			// Sunset Blitz: the right side, without the HUD label in the painting's left third
			.extract({ left: file === 'w5_sunset_blitz' ? 296 : 60, top: 14, width: 924, height: 520 })
			.flatten({ background: '#120d09' })
			.webp({ quality: 88 })
			.toFile(out(`courses/${WORLDS[Math.floor(index / 8)]}-${(index % 8) + 1}.webp`))
	)
);

await Promise.all(
	['silver', 'bronze', 'gold'].map((medal) =>
		sharp(`${ART}medals/${medal}.png`)
			.resize({ width: 640 })
			.webp({ quality: 90 })
			.toFile(out(`sprites/medal-${medal}.webp`))
	)
);

// One pose per move for the list below the sprint
const POSES = { hop: 'hop', leap: 'float', slide: 'slide_low', dash: 'dash', brake: 'run_contact' };
await Promise.all(
	Object.entries(POSES).map(([move, pose]) =>
		sharp(`${ART}character/${pose}.png`)
			.resize({ width: 384 })
			.webp({ quality: 88, alphaQuality: 92 })
			.toFile(out(`sprites/move-${move}.webp`))
	)
);

console.log('game art → src/lib/assets/{sprint,courses,sprites}/');
