import { $ } from "bun";
import { readdirSync, rmSync, watch, existsSync, mkdirSync } from 'node:fs';
import path from "node:path";
import { Elysia } from 'elysia';
import { staticPlugin } from "@elysiajs/static";
import { html, Html } from '@elysiajs/html'
import Index from './components/Index';
import Gallery from './components/Gallery';
import Layout from './components/Layout';

const thumbnailDir = path.join(__dirname, '../thumbnails');
const imageDir = path.join(__dirname, '../images');
const getThumbPath = (file: string) => path.join(thumbnailDir, file);
const getImagePath = (file: string) => path.join(imageDir, file);
const app = new Elysia();

if (!existsSync(imageDir)) {
  mkdirSync(imageDir);
}
if (!existsSync(thumbnailDir)) {
  mkdirSync(thumbnailDir);
}

app.use(html());
app.use(
  staticPlugin({
    assets: thumbnailDir,
    prefix: "/thumbnails",
  }),
);
app.use(
  staticPlugin({
    assets: imageDir,
    prefix: "/images",
  }),
);
app.use(
  staticPlugin({
    assets: path.join(__dirname, '../static'),
    prefix: "/static",
  }),
);

app
  .get("/", Layout(Index))
  .get('/gallery', Layout(Gallery))
  .get("/img/:src", ({ params: { src } }) => (
    <div id="modal" _="on closeModal add .closing then wait for animationend then remove me">
      <div class="modal-underlay" _="on click trigger closeModal"></div>
      <div class="modal-content">
        <img src={`/images/${src}`} class="loading" />
      </div>
    </div>
  ))
  .get("/thumb/:id", ({ params: { id } }) => (
    <img
      src={`/thumbnails/${id}`}
      class="loading"
      hx-get={`/img/${id}`}
      hx-target="body"
      hx-swap="beforeend"
    />
  ))
  .listen(5000, ({ hostname, port }) => {
    console.log(`🦊 Elysia is running at http://${hostname}:${port}`);
  });

function makeThumbnails() {
  const imageFiles = readdirSync(imageDir);
  const thumnailsFiles = readdirSync(thumbnailDir);
  const addedFiles = imageFiles.filter(f => !thumnailsFiles.includes(f));
  const removedFiles = thumnailsFiles.filter(f => !imageFiles.includes(f));
  addedFiles.forEach(f => {
    $`magick ${getImagePath(f)} -strip -thumbnail '350x>' -auto-orient ${getThumbPath(f)}`.text()
  });
  removedFiles.forEach(f => rmSync(getThumbPath(f)));
  console.log('[x] added files files: ', addedFiles);
  console.log('[x] removed files: ', removedFiles);
}

const watcher = watch(imageDir, { recursive: true }, (eventType) => {
  if (eventType === 'rename') {
    makeThumbnails();
  }
});

process.on('SIGINT', () => {
  console.log('Stopping directory watch.');
  watcher.close();
  process.exit();
});

makeThumbnails();
