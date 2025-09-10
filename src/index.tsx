import path from 'node:path';
import { readdirSync } from 'node:fs';
import { Html } from '@elysiajs/html'

const imageFiles = readdirSync(path.join(__dirname, '../images'));

const HomePage = () => {
  return (
    <div style={{ padding: '2rem' }}>
      {imageFiles.map(item => <img src={`/images/${item}`} />)}
      <h1>Hello from Bun, HTMX, and TSX!</h1>
      <button
        hx-get="/clicked"
        hx-swap="outerHTML"
        hx-target="#message"
      >
        Click me
      </button>
      <p id="message"></p>
    </div>
  );
};

export default HomePage;
