# EHD Foundation – MERN website

- `client/`: React frontend (Vite + React Router). **Built.**
- `server/`: Express + MongoDB API (form storage + admin dashboard API). On Vercel it runs as one serverless function, `api/index.js`.

## Run the frontend

```bash
cd client
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in client/dist
```

## Run the API locally

```bash
cp .env.example .env   # fill in MONGODB_URI, ADMIN_USERNAME, ADMIN_PASSWORD, JWT_SECRET
npm install
npm run dev:api        # http://localhost:5000 (the Vite dev server proxies /api to it)
```

## Admin dashboard (`/admin`)

Hidden page, not linked anywhere on the site: open `https://<site>/admin` and sign in.

- Login is checked by the server; the username and password are the `ADMIN_USERNAME` / `ADMIN_PASSWORD`
  environment variables (Vercel → Project → Settings → Environment Variables; redeploy after changing).
- 5 wrong passwords from one IP lock that IP out for 15 minutes. Sessions last 12 hours.
- Shows totals per form, entries grouped by day, filter by year / month, search, CSV export, delete.
- Reference IDs: `HD-<D|V|C>-<DDMMYYYY>-<NN>`, e.g. `HD-D-17122026-01` = first donation on 17 Dec 2026
  (Pakistan time). The counter restarts every day per form; deleted IDs are never reused.

## Deploying (Vercel)

`vercel.json` in the repo root builds `client/` and serves `api/index.js` for `/api/*`.
Run `vercel deploy --prod` from the repo root. MongoDB Atlas → Network Access must allow
`0.0.0.0/0`, because Vercel functions do not have fixed IP addresses.

## Deploying (any Node.js host: VPS, cPanel/Hostinger Node app, Render, Railway)

Needs Node.js 22.9 or newer. One process serves both the website and the API.

```bash
npm install
npm --prefix client install
npm run build          # builds client/dist
npm start              # http://localhost:5000 (set PORT to change)
```

Put the environment variables in `.env` next to `package.json`, or set them in the host's panel.
Startup file / entry point: `server/start.js`. Allow the server's IP (or `0.0.0.0/0`) in
MongoDB Atlas → Network Access.

## Images

All images are served from `client/public/media/` as optimised WebP copies.
They are **not** hot-linked from ehd.org.pk, because that server takes 15–40 s per image.

- Reference an image in code with `media('2026/02/photo.jpg')`, or `thumb(...)` for a small version.
  The path is the part after `wp-content/uploads/`.
- `npm run media` downloads any new image once, caches the original in `client/.media-cache/`,
  and writes the optimised copies. Run it after adding an image.
- `npm run media:prune` deletes optimised files that no page uses any more.

## Where things live (`client/src`)

| What | File |
| --- | --- |
| Routes | `App.jsx` |
| Header / footer | `components/Header.jsx`, `components/Footer.jsx` |
| Contact, bank details, social links, site images | `data/site.js` |
| About / Team / partner images, team members | `data/pages.js` |
| Gallery photos and videos | `data/gallery.js` |
| The 9 projects | `data/projects.js` |
| Pages | `pages/*.jsx` (Home sections in `components/home/`) |
| Forms | `pages/Volunteer.jsx`, `pages/Collaboration.jsx`, `pages/Donation.jsx` |
| Form submission | `services/api.js`: saves to the API (gets the reference ID), then emails via Web3Forms with the form name and ID in the subject. The receiving inbox is set in the Web3Forms dashboard. |
| Admin dashboard | `admin/` (lazy-loaded at `/admin`); API in `server/app.js` |
