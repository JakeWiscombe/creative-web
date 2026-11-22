import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import * as plantData from './lib/plantData.js';

const app = express();
const PORT = process.env.PORT || 3001;
const lightLevels = ['low', 'medium', 'bright'];

app.use(express.json());

app.use((req, res, next) => {
	console.log(`[plant-api] ${req.method} ${req.path}`);
	next();
});

app.get('/api/plants', async (req, res) => {
	const light = req.query.light;
	if (light !== undefined && !lightLevels.includes(light)) {
		return res.status(400).json({ error: 'light must be low, medium or bright' });
	}

	try {
		const plants = await plantData.getAll(light);
		res.json(plants);
	} catch (err) {
		console.error('Failed to read plants:', err.message);
		res.status(500).json({ error: 'Could not read plants' });
	}
});

app.get('/api/plants/:id', async (req, res) => {
	const { id } = req.params;
	if (!mongoose.isValidObjectId(id)) {
		return res.status(404).json({ error: 'Plant not found' });
	}

	try {
		const plant = await plantData.getById(id);
		if (!plant) {
			return res.status(404).json({ error: 'Plant not found' });
		}
		res.json(plant);
	} catch (err) {
		console.error('Failed to read plant:', err.message);
		res.status(500).json({ error: 'Could not read plant' });
	}
});

app.post('/api/plants', async (req, res) => {
	const { name, species, lightNeeds } = req.body ?? {};
	if (
		typeof name !== 'string' ||
		!name.trim() ||
		typeof species !== 'string' ||
		!species.trim() ||
		!lightLevels.includes(lightNeeds)
	) {
		return res.status(400).json({ error: 'name, species and a valid lightNeeds are required' });
	}

	try {
		const newPlant = await plantData.create({
			name: name.trim(),
			species: species.trim(),
			lightNeeds,
			swapped: false
		});
		res.status(201).json(newPlant);
	} catch (err) {
		console.error('Failed to create plant:', err.message);
		res.status(500).json({ error: 'Could not create plant' });
	}
});

app.patch('/api/plants/:id', async (req, res) => {
	const { id } = req.params;
	if (!mongoose.isValidObjectId(id)) {
		return res.status(404).json({ error: 'Plant not found' });
	}
	if (typeof req.body?.swapped !== 'boolean') {
		return res.status(400).json({ error: 'swapped must be true or false' });
	}

	try {
		const updated = await plantData.update(id, { swapped: req.body.swapped });
		if (!updated) {
			return res.status(404).json({ error: 'Plant not found' });
		}
		res.json(updated);
	} catch (err) {
		console.error('Failed to update plant:', err.message);
		res.status(500).json({ error: 'Could not update plant' });
	}
});

app.delete('/api/plants/:id', async (req, res) => {
	const { id } = req.params;
	if (!mongoose.isValidObjectId(id)) {
		return res.status(404).json({ error: 'Plant not found' });
	}

	try {
		const removed = await plantData.remove(id);
		if (!removed) {
			return res.status(404).json({ error: 'Plant not found' });
		}
		res.status(204).send();
	} catch (err) {
		console.error('Failed to delete plant:', err.message);
		res.status(500).json({ error: 'Could not delete plant' });
	}
});

async function start() {
	if (!process.env.MONGODB_URI) {
		console.error('MONGODB_URI is required in .env');
		process.exit(1);
	}

	try {
		await mongoose.connect(process.env.MONGODB_URI);
		console.log('Connected to MongoDB');
	} catch (err) {
		console.error('Could not connect to MongoDB. Check MONGODB_URI in .env:', err.message);
		process.exit(1);
	}

	app.listen(PORT, () => {
			console.log(`Plant Swap API listening on port ${PORT}`);
	});
}

start();
