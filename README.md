# EHD Foundation – MERN website

- `client/`: React frontend (Vite + React Router). **Built.**
- `server/`: Express + MongoDB API. *Not started yet.*

## Run the frontend

```bash
cd client
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in client/dist
```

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
| Form submission | `services/api.js`. Set `VITE_API_URL` in `client/.env` once the API exists; forms POST to `/api/forms/<volunteer|collaboration|donation>` |
