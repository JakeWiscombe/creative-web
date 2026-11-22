## Follow the Flow - Requirement 9

### 1. Where is it decided?

The database name `PlantJakeW` is set in the `MONGODB_URI` inside the Express `.env` file. The `index.js` file uses this to connect to MongoDB. In `models/Plant.js`, the Plant model is created, and Mongoose automatically uses the collection name `plants` to store the plant data.

### 2. Follow the filter

1. When someone visits `/shelf?light=low`, the `load()` function in `+page.server.js` reads the `light=low` filter from the URL.

2. It then calls `fetchPlants('low')` in `plantApi.js`, which sends a request to Express for plants that need low light.

3. Express reads the light filter and passes it to the `getAll()` function in `plantData.js`.

4. The `getAll()` function searches MongoDB using `Plant.find({ lightNeeds: light })` to find plants that match the selected light level.

5. The matching plants are sent back to SvelteKit and displayed on the shelf page. When a different filter is selected, the page reloads the data to show the new results.

### 3. What is a plant's id?

MongoDB gives each plant a unique ID called `_id`, which is stored as an ObjectId. The `models/Plant.js` file changes this into a string called `id`, making it easier to use in the app.

The shelf page uses this ID to view, update, or delete a plant. When someone opens a plant's details, the ID is passed through `+page.server.js` and `plantApi.js` to Express, which finds the correct plant. The ID stays as a string throughout this process, so it doesn't need to be changed into a number.