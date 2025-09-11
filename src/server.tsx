import { existsSync, mkdirSync } from 'node:fs';
import path from "node:path";
import { Elysia } from 'elysia';
import { staticPlugin } from "@elysiajs/static";
import { html, Html } from '@elysiajs/html'
import Index from './components/Index';
import Gallery from './components/Gallery';
import Layout from './components/Layout';
import AutoThumbnail from "./AutoThumbnails";

const thumbnailDir = path.join(__dirname, '../thumbnails');
const imageDir = path.join(__dirname, '../images');
AutoThumbnail(imageDir, thumbnailDir);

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
    noCache: true,
  }),
);
app.use(
  staticPlugin({
    assets: imageDir,
    prefix: "/images",
    noCache: true,
  }),
);
app.use(
  staticPlugin({
    assets: path.join(__dirname, '../static'),
    prefix: "/static",
    noCache: true,
  }),
);

app
  .get("/", Layout(Index))
  .get('/gallery', Layout(Gallery))
  .get("/img/:src", ({ params: { src } }) => (
    <div id="modal" _="on closeModal add .closing then wait for animationend then remove me">
      <div class="modal-underlay" _="on click trigger closeModal"></div>
      <div class="modal-content">
        <img src={`/images/${src}`} class="loading" _="on load if me.complete remove .loading" />
      </div>
    </div>
  ))
  .get("/thumb/:id", ({ params: { id } }) => (
    <img
      data-src={`/thumbnails/${id}`}
      src="/static/bars.svg"
      class="lazy-image"
      hx-get={`/img/${id}`}
      hx-target="body"
      hx-swap="beforeend"
    />
  ))
  .listen(5000, ({ hostname, port }) => {
    console.log(`🦊 Elysia is running at http://${hostname}:${port}`);
  });
