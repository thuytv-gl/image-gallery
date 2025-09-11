import type { BunRequest } from 'bun';
import path from 'node:path';
import { readdirSync } from 'node:fs';
import { Html } from '@elysiajs/html'

export default function({ request }: { request: BunRequest }) {
  const query = new URL(request.url).searchParams;
  const imageFiles = readdirSync(path.join(__dirname, '../../images'));
  const width = parseInt(query.get('screenWidth') || '1920');
  const colunmWidth = 370;
  const colsCount = Math.max(Math.floor(width / colunmWidth), 1);
  const cols: string[][] = Array(colsCount).fill(null).map(() => ([]));

  let currentCol = 0;
  for (let i = 0; i < imageFiles.length; i++) {
    cols[currentCol]?.push(imageFiles[i]!);
    currentCol++;
    if (currentCol === colsCount) {
      currentCol = 0;
    }
  }

  return (
    <div
      class="gallary-container"
      _="on load if window.lazyImage exists call window.lazyImage('.lazy-image').init()"
    >
      {cols.map((ch: string[]) => (
        <div class="gallary-col">
          {ch.map(id => (
            <div class="thumbnail-wrapper">
              <img
                data-src={`/thumbnails/${id}`}
                title={id}
                loading="lazy"
                src="/static/bars.svg"
                class="lazy-image"
                hx-get={`/img/${id}`}
                hx-target="body"
                hx-swap="beforeend"
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};
