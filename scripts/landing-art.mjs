// Encodes the landing page paintings (docs/art/landing/*.png, generated with GPT Astra, see PROVENANCE.md there) into
// src/lib/assets/landing/ and builds the link preview static/og.jpg (1200×630) from the same layers:
//   node scripts/landing-art.mjs
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const path = (relative) => fileURLToPath(new URL(`../${relative}`, import.meta.url));
const art = (name) => path(`docs/art/landing/${name}.png`);
const OUT = path('src/lib/assets/landing');
mkdirSync(OUT, { recursive: true });

const plate = (name) => sharp(art(name)).webp({ quality: 90, smartSubsample: true, effort: 6 }).toFile(`${OUT}/${name}.webp`);
/** Cutouts lose their empty margin, so CSS sizes are the size of the figure itself */
const cutout = (name, width) =>
	sharp(art(name)).trim({ threshold: 1 }).resize({ width, withoutEnlargement: true }).webp({ quality: 88, alphaQuality: 92, effort: 6 }).toFile(`${OUT}/${name}.webp`);

await Promise.all([
	...['plate-wide', 'plate-tall', 'finale-wide', 'finale-tall'].map(plate),
	cutout('squirrel-glide', 1600),
	cutout('ghost-glide', 1600),
	cutout('foreground-leaves', 2172),
	cutout('squirrel-peek', 1000),
	...['leaf-1', 'leaf-2', 'leaf-3'].map((name) => cutout(name, 160))
]);

// Link preview: the hero in one frame
const layer = (name, width) => sharp(`${OUT}/${name}.webp`).resize({ width }).png().toBuffer();
const title = await sharp({
	text: { text: '<span foreground="#ffe08a">Dashnut</span>', font: 'Lilita One 150', fontfile: 'D:/repos/dash/game/fonts/LilitaOne-Regular.ttf', rgba: true, dpi: 96 }
})
	.png()
	.toBuffer({ resolveWithObject: true });
const shadow = await sharp(title.data).linear([0, 0, 0, 0.9], [42, 24, 12, 0]).png().toBuffer();
const left = Math.round((1200 - title.info.width) / 2);
await sharp(art('plate-wide'))
	.resize(1200, 630, { fit: 'cover', position: 'bottom' })
	.composite([
		...[8, 6, 4, 2].map((offset) => ({ input: shadow, left, top: 48 + offset })),
		{ input: title.data, left, top: 48 },
		{ input: await layer('ghost-glide', 470), left: 690, top: 215 },
		{ input: await layer('squirrel-glide', 600), left: 90, top: 270 }
	])
	.jpeg({ quality: 86, mozjpeg: true })
	.toFile(path('static/og.jpg'));

console.log('landing art → src/lib/assets/landing/, static/og.jpg');
