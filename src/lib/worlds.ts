/**
 * The five worlds with their paintings, gameplay loops and courses, in the game's order (course_catalog.gd in the game
 * repo). Names are the game's proper nouns, identical in every locale. Slot 7 opens with a world's twelve acorns, slot 8 with
 * gold on its six main courses.
 */
import type { Picture } from '@sveltejs/enhanced-img';
import bloomworksWebm from '#lib/assets/clips/bloomworks.webm?url';
import bloomworksMp4 from '#lib/assets/clips/bloomworks.mp4?url';
import bloomworksPoster from '#lib/assets/clips/bloomworks.webp?w=480;800;1440&enhanced';
import citadelWebm from '#lib/assets/clips/citadel.webm?url';
import citadelMp4 from '#lib/assets/clips/citadel.mp4?url';
import citadelPoster from '#lib/assets/clips/citadel.webp?w=480;800;1440&enhanced';
import frostwellWebm from '#lib/assets/clips/frostwell.webm?url';
import frostwellMp4 from '#lib/assets/clips/frostwell.mp4?url';
import frostwellPoster from '#lib/assets/clips/frostwell.webp?w=480;800;1440&enhanced';
import kitewoodsWebm from '#lib/assets/clips/kitewoods.webm?url';
import kitewoodsMp4 from '#lib/assets/clips/kitewoods.mp4?url';
import kitewoodsPoster from '#lib/assets/clips/kitewoods.webp?w=480;800;1440&enhanced';
import millWebm from '#lib/assets/clips/mill.webm?url';
import millMp4 from '#lib/assets/clips/mill.mp4?url';
import millPoster from '#lib/assets/clips/mill.webp?w=480;800;1440&enhanced';
import bloomworks from '#lib/assets/worlds/bloomworks.webp?w=800;1280;1672&enhanced';
import citadel from '#lib/assets/worlds/citadel.webp?w=800;1280;1672&enhanced';
import frostwell from '#lib/assets/worlds/frostwell.webp?w=800;1280;1672&enhanced';
import kitewoods from '#lib/assets/worlds/kitewoods.webp?w=800;1280;1672&enhanced';
import mill from '#lib/assets/worlds/mill.webp?w=800;1280;1672&enhanced';
import { m } from '#lib/paraglide/messages.js';

const paintings = import.meta.glob<Picture>('./assets/courses/*.webp', { eager: true, import: 'default', query: { w: '240;480', enhanced: true } });

export type World = {
	id: string;
	name: string;
	text: () => string;
	/** What it costs: free, partly free, or part of the full game */
	access: () => string;
	painting: Picture;
	clip: { webm: string; mp4: string; poster: Picture };
	courses: { name: string; painting: Picture }[];
};

const courses = (id: string, names: string[]) => names.map((name, index) => ({ name, painting: paintings[`./assets/courses/${id}-${index + 1}.webp`] }));

export const worlds: World[] = [
	{
		id: 'mill',
		name: 'The Mill',
		text: m.world_mill_text,
		access: m.world_free_mill,
		painting: mill,
		clip: { webm: millWebm, mp4: millMp4, poster: millPoster },
		courses: courses('mill', ['First Light', 'Broken Timber', 'Sawtooth Hall', 'Haul Line', 'Timber Swing', 'Last Shift', 'Spring Loft', 'Prism Rush'])
	},
	{
		id: 'kitewoods',
		name: 'The Kitewoods',
		text: m.world_kitewoods_text,
		access: m.world_free_kitewoods,
		painting: kitewoods,
		clip: { webm: kitewoodsWebm, mp4: kitewoodsMp4, poster: kitewoodsPoster },
		courses: courses('kitewoods', [
			'Kite Crossing',
			'Hawk Ridge',
			'Updraft Valley',
			'The Sailworks',
			'Moonlit Orchard',
			'Morning Market',
			'Stormbell Crown',
			'Prism Skyline'
		])
	},
	{
		id: 'frostwell',
		name: 'Frostwell Ruins',
		text: m.world_frostwell_text,
		access: m.world_full,
		painting: frostwell,
		clip: { webm: frostwellWebm, mp4: frostwellMp4, poster: frostwellPoster },
		courses: courses('frostwell', [
			'Thawgate',
			'Whitewing Cloister',
			'Splintered Baths',
			'Counterweight Hall',
			'Mirror Reservoir',
			'Last Warmth',
			'The Closing Wall',
			'Prism Vault'
		])
	},
	{
		id: 'bloomworks',
		name: 'Bloomworks',
		text: m.world_bloomworks_text,
		access: m.world_full,
		painting: bloomworks,
		clip: { webm: bloomworksWebm, mp4: bloomworksMp4, poster: bloomworksPoster },
		courses: courses('bloomworks', ['Glasswake', 'Piston Orchard', 'Root Circuit', 'Iris Foundry', 'Canopy Exchange', 'Seed Freight', 'Loopglass', 'Prism Overdrive'])
	},
	{
		id: 'citadel',
		name: 'Sunbanner Citadel',
		text: m.world_citadel_text,
		access: m.world_full,
		painting: citadel,
		clip: { webm: citadelWebm, mp4: citadelMp4, poster: citadelPoster },
		courses: courses('citadel', ['Cannon Battery', 'Catapult Court', 'Lance Gallery', 'Bridgeworks', 'Siege Convoy', 'Last Salvo', 'Crownworks', 'Sunset Blitz'])
	}
];
