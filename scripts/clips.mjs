// Encodes the silent gameplay loops of the world chapters (src/lib/assets/clips/<world>.{webm,mp4,webp}) from recorded
// frames. Needs ffmpeg with libsvtav1 and libx264:
//   node scripts/clips.mjs [world …]
//
// The frames come from the game repo's git-ignored artifacts/web-shots/ (see docs/PROJECT.md#gameplay-clips): 1920×1080 JPEGs
// at 60 fps, 331 per world. Cropped to 75 % so the squirrel is large enough inside a phone frame, faded at both ends so the
// loop has no jump. AV1 first, H.264 for browsers without it, the poster is one second in.
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import sharp from 'sharp';

const run = promisify(execFile);
const FRAMES = 'D:/repos/dash/artifacts/web-shots/clips';
/** Top edge of the 1440×810 crop, in 720p pixels: keeps the track of that course in the picture */
const TOP = { mill: 150, kitewoods: 30, frostwell: 175, bloomworks: 150, citadel: 130 };
const LENGTH = 331 / 60;

const out = (file) => fileURLToPath(new URL(`../src/lib/assets/clips/${file}`, import.meta.url));
/** The JPEGs are full range BT.601; phones expect limited range BT.709 */
const COLOR = ['-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709'];
const wanted = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(TOP);

for (const world of wanted) {
	const top = Math.floor(TOP[world] * 1.5);
	const input = ['-y', '-v', 'error', '-framerate', '60', '-i', `${FRAMES}/${world}/%04d.jpg`];
	const filter = (size, extra = '') =>
		`crop=1440:810:180:${top},scale=${size}:flags=lanczos:out_color_matrix=bt709:out_range=tv,fade=in:st=0:d=0.18:color=0x120d09,fade=out:st=${(LENGTH - 0.2).toFixed(2)}:d=0.2:color=0x120d09${extra}`;
	await Promise.all([
		run('ffmpeg', [
			...input,
			'-vf',
			filter('1024:576'),
			'-c:v',
			'libsvtav1',
			'-preset',
			'4',
			'-crf',
			'50',
			'-pix_fmt',
			'yuv420p10le',
			...COLOR,
			'-an',
			out(`${world}.webm`)
		]),
		run('ffmpeg', [
			...input,
			'-vf',
			filter('960:540', ',fps=30'),
			'-c:v',
			'libx264',
			'-preset',
			'slow',
			'-crf',
			'28',
			'-pix_fmt',
			'yuv420p',
			...COLOR,
			'-movflags',
			'+faststart',
			'-an',
			out(`${world}.mp4`)
		]),
		sharp(`${FRAMES}/${world}/0060.jpg`)
			.extract({ left: 180, top, width: 1440, height: 810 })
			.webp({ quality: 84, effort: 6 })
			.toFile(out(`${world}.webp`))
	]);
	console.log(`${world} → src/lib/assets/clips/`);
}
