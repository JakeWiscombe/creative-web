# Plant Swap Shelf

The repository contains two independent projects: `S2bStarterExpress` (port 3001) and `S2bStarterSveltekit` (port 5173). Do not commit either `.env` file. Each project has a `.env.example` containing variable names only.

## Run it

1. In `S2bStarterExpress`, run `npm install`, copy `.env.example` to `.env`, set `MONGODB_URI` to your MongoDB Atlas connection string using the database `PlantJakeW`, then run `npm run dev`.
2. In a second terminal, in `S2bStarterSveltekit`, run `npm install`, copy `.env.example` to `.env`, set `PLANT_API_URL` to the Express API address, then run `npm run dev`.
3. Open http://localhost:5173/shelf. Four sample plants are in the configured `PlantJakeW` database; use Compass to confirm. If you connect a different database, add at least three plants from the form.

## Follow the flow

### 1. Where is it decided?

Express connects to `PlantJakeW`; its name is the path segment of `MONGODB_URI` in `S2bStarterExpress/.env`, which `S2bStarterExpress/index.js` passes to `mongoose.connect(process.env.MONGODB_URI)`. `S2bStarterExpress/models/Plant.js` creates the `Plant` model from the schema, and Mongoose derives the `plants` collection from that model name.

### 2. Follow the filter

1. `/shelf?light=low` is read from `url.searchParams` in `S2bStarterSveltekit/src/routes/shelf/+page.server.js` `load()` function.
2. `load()` calls `fetchPlants('low')` in `src/lib/server/plantApi.js`, which requests `/api/plants?light=low` from Express.
3. Express `index.js` reads `req.query.light` and calls `getAll(light)` in `lib/plantData.js`.
4. `getAll()` runs `Plant.find({ lightNeeds: light })` in MongoDB, and its result is returned through Express and `fetchPlants()` to `load()`.
5. SvelteKit passes the returned plants to `src/routes/shelf/+page.svelte`, which renders the filtered shelf. The filter links use `data-sveltekit-reload` so changing the query runs `load()` again.

### 3. What is a plant's id?

MongoDB stores the id as an `_id` ObjectId, and `models/Plant.js` serializes it as a string property `id` in Express JSON. `src/routes/shelf/+page.svelte` uses `plant.id` in the detail link and PATCH/DELETE requests; the detail `load()` in `src/routes/shelf/[id]/+page.server.js` passes `params.id` to `fetchPlant()` in `src/lib/server/plantApi.js`, which calls Express `GET /api/plants/:id` and receives the string id without converting it to a number.
