import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.disable('x-powered-by');

// Preserve Cache-Control rules from _headers
const immutableDirs = ['assets', 'fonts', 'sounds'];
const staticDirs = [...immutableDirs, 'media'];
const cachedDirs = ['css'];
const publicFiles = new Set([
  'index.html',
  'favicon.png',
  'browser-defaults.json',
  'catalog-ps5.json',
]);

for (const dir of staticDirs) {
  app.use(
    `/${dir}`,
    express.static(path.join(__dirname, dir), {
      dotfiles: 'ignore',
      maxAge: immutableDirs.includes(dir) ? '365d' : 0,
      immutable: immutableDirs.includes(dir),
    }),
  );
}

app.use(
  '/js/dist',
  express.static(path.join(__dirname, 'js', 'dist'), {
    dotfiles: 'ignore',
    maxAge: '7d',
  }),
);

app.use(
  '/js',
  express.static(path.join(__dirname, 'js'), {
    dotfiles: 'ignore',
    maxAge: 0,
  }),
);

for (const dir of cachedDirs) {
  app.use(
    `/${dir}`,
    express.static(path.join(__dirname, dir), {
      dotfiles: 'ignore',
      maxAge: '7d',
    }),
  );
}

for (const file of publicFiles) {
  app.get(`/${file}`, (_req, res) => {
    res.sendFile(path.join(__dirname, file));
  });
}

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.use('/catalog', (_req, res) => {
  res.status(404).json({ error: 'The store is temporarily unavailable.' });
});

app.use((req, res) => {
  if (req.method === 'GET' && req.accepts('html')) {
    const ext = path.extname(req.path);
    if (!ext) {
      return res.sendFile(path.join(__dirname, 'index.html'));
    }
  }
  return res.status(404).end();
});

app.listen(PORT, HOST, () => {
  console.log(`PS Launcher Simulator listening on http://${HOST}:${PORT}`);
});
