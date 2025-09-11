import { $ } from "bun";
import path from "node:path";
import { readdirSync, rmSync, watch } from 'node:fs';

function AutoThumbnail(imageDir: string, thumbnailDir: string) {
  const getThumbPath = (file: string) => path.join(thumbnailDir, file);
  const getImagePath = (file: string) => path.join(imageDir, file);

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

  const watcher = watch(imageDir, { recursive: true }, (eventType) => {
    if (eventType === 'rename') {
      AutoThumbnail(imageDir, thumbnailDir);
    }
  });

  process.on('SIGINT', () => {
    console.log('Stopping directory watch.');
    watcher.close();
    process.exit();
  });
}

export default AutoThumbnail;
