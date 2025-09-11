import type { BunRequest } from 'bun';
import path from 'node:path';
import { readdirSync } from 'node:fs';
import { Html } from '@elysiajs/html'

export default function({ request }: { request: BunRequest }) {
  console.log(arguments);
  const query = new URL(request.url).searchParams;
  const imageFiles = readdirSync(path.join(__dirname, '../../images'));
  const width = parseInt(query.get('screenWidth') || '1920');
  const colunmWidth = 370;
  const colsCount = Math.floor(width / colunmWidth);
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
    <div class="gallary-container">
      {cols.map((ch: string[]) => (
        <div class="gallary-col">
          {ch.map(item => (
            <div class="thumbnail-wrapper" hx-get={`/thumb/${item}`} hx-trigger="load">
              <img alt="Result loading..." class="htmx-indicator" width="150" src="/static/bars.svg" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};
