import path from "node:path";
import { Elysia } from 'elysia';
import { staticPlugin } from "@elysiajs/static";
import HomePage from './index.tsx';
import { html, Html } from '@elysiajs/html'

const app = new Elysia();
app.use(html());
app.use(
  staticPlugin({
    assets: path.join(__dirname, '../images'),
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
  .get("/", () => (
    <html lang="en">
      <head>
        <title>Bun + HTMX + TSX</title>
        <script src="/static/htmx.min.js"></script>
      </head>
      <body>
        <HomePage />
      </body>
    </html>
  ))
  .get("/clicked", () => (
    <p>you clicked xxx</p>
  ))
  .listen(5000, ({ hostname, port }) => {
    console.log(`🦊 Elysia is running at http://${hostname}:${port}`);
  });
