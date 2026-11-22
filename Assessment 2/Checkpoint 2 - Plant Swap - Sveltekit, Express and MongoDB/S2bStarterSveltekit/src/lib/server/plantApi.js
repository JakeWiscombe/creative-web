import { PLANT_API_URL } from '$app/env/private';

export async function fetchPlants(light) {
	const query = light ? `?${new URLSearchParams({ light })}` : '';
	const res = await fetch(`${PLANT_API_URL}/api/plants${query}`);
	if (!res.ok) {
		throw new Error(`Plant API responded with ${res.status}`);
	}
	return res.json();
}

export async function fetchPlant(id) {
	const res = await fetch(`${PLANT_API_URL}/api/plants/${encodeURIComponent(id)}`);
	if (res.status === 404) {
		return null;
	}
	if (!res.ok) {
		throw new Error(`Plant API responded with ${res.status}`);
	}
	return res.json();
}

export async function createPlant(data) {
	const res = await fetch(`${PLANT_API_URL}/api/plants`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(data)
	});
	if (!res.ok) {
		throw new Error(`Plant API responded with ${res.status}`);
	}
	return res.json();
}

export async function updatePlant(id, changes) {
	const res = await fetch(`${PLANT_API_URL}/api/plants/${encodeURIComponent(id)}`, {
		method: 'PATCH',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(changes)
	});
	if (res.status === 404) {
		return null;
	}
	if (!res.ok) {
		throw new Error(`Plant API responded with ${res.status}`);
	}
	return res.json();
}

export async function deletePlant(id) {
	const res = await fetch(`${PLANT_API_URL}/api/plants/${encodeURIComponent(id)}`, {
		method: 'DELETE'
	});
	if (res.status === 404) {
		return false;
	}
	if (!res.ok) {
		throw new Error(`Plant API responded with ${res.status}`);
	}
	return true;
}
