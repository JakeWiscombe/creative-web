import { error } from '@sveltejs/kit';
import { fetchPlants } from '#lib/server/plantApi.js';

const lightLevels = ['low', 'medium', 'bright'];

export async function load({ url }) {
	const light = url.searchParams.get('light');
	if (light && !lightLevels.includes(light)) {
		error(400, 'Light filter must be low, medium or bright.');
	}

	try {
		const plants = await fetchPlants(light);
		return { plants, light };
	} catch (err) {
		console.error('Failed to reach the Plant API:', err.message);
		error(502, "Couldn't reach the Plant API. Is the Express server running?");
	}
}
