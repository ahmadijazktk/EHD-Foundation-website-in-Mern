// Local development server for the API: `npm run dev:api` (reads ../.env).
// The Vite dev server proxies /api to this port (see client/vite.config.js).
import app from './app.js';

const port = Number(process.env.PORT) || 5000;
app.listen(port, () => console.log(`EHD API running on http://localhost:${port}`));
