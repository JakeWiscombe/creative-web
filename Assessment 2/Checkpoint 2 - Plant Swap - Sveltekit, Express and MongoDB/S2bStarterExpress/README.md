# Express API

The API connects to MongoDB with `MONGODB_URI` from `.env` and listens on port 3001.

```powershell
npm install
Copy-Item .env.example .env
# Add your MongoDB connection string to .env; use the PlantJakeW database.
npm run dev
```

The `/api/plants` routes call `lib/plantData.js`; `models/Plant.js` defines the document schema and the `plants` collection.
