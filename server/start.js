// Production server for any Node.js host (VPS, Hostinger/cPanel Node app, Render, Railway...).
// Serves the built website (client/dist) and the API from one process.
// 1. npm install && npm --prefix client install && npm run build
// 2. npm start            (reads .env; port = PORT or 5000)
// Not needed on Vercel, which uses vercel.json + api/index.js instead.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import app from './app.js';

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'client', 'dist');

app.use('/admin', (req, res, next) => {
  res.set('X-Robots-Tag', 'noindex, nofollow');
  next();
});
app.use(express.static(dist, { index: false, maxAge: '7d' }));
// Every other page is handled by the React app.
app.get(/^(?!\/api\/).*/, (req, res) => {
  res.set('Cache-Control', 'no-cache');
  res.sendFile(path.join(dist, 'index.html'));
});

const port = Number(process.env.PORT) || 5000;
app.listen(port, () => console.log(`EHD website running on http://localhost:${port}`));
