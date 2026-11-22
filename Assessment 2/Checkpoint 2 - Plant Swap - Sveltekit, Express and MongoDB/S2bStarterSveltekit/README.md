# SvelteKit app

The app loads the shelf from the Express API on the server. It listens on port 5173.

```powershell
npm install
Copy-Item .env.example .env
# Set PLANT_API_URL to the Express API address in your local .env
npm run dev
```

The shelf page is at `/shelf`; a plant detail page is at `/shelf/<id>`.
