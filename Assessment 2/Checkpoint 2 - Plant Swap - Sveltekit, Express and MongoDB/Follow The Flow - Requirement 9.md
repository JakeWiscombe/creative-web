## Follow the Flow - Requirement 9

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
