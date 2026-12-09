// Generates warm, obviously-temporary placeholder photographs so the layout can be built
// before the real work arrives. Delete the generated files once real photographs are in place.
import sharp from 'sharp';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('../src/photos/', import.meta.url).pathname;
const sets = {
  people:    [[3, 4, 'Portrait'], [2, 3, 'Portrait'], [3, 2, 'Landscape'], [4, 5, 'Portrait'], [3, 2, 'Landscape']],
  lifestyle: [[3, 2, 'Landscape'], [4, 5, 'Portrait'], [16, 9, 'Wide'], [2, 3, 'Portrait'], [1, 1, 'Square']],
  travel:    [[16, 9, 'Wide'], [3, 2, 'Landscape'], [2, 3, 'Portrait'], [3, 2, 'Landscape'], [21, 9, 'Panorama']],
};
const palettes = [
  ['#5a3a2e', '#1c1512'], ['#6b5a46', '#241d18'], ['#3a4a4f', '#15181a'],
  ['#7a5a3a', '#2a1e14'], ['#4a3f55', '#1a161e'], ['#5f6a4e', '#1b1f16'],
];

let n = 0;
for (const [genre, list] of Object.entries(sets)) {
  mkdirSync(join(root, genre), { recursive: true });
  for (let i = 0; i < list.length; i++) {
    const [aw, ah, label] = list[i];
    const W = 2400, H = Math.round((W * ah) / aw);
    const [a, b] = palettes[n++ % palettes.length];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
      <defs>
        <radialGradient id="g" cx="${35 + (i * 13) % 40}%" cy="${30 + (i * 17) % 40}%" r="80%">
          <stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#g)"/>
      <text x="50%" y="52%" text-anchor="middle" font-family="Georgia, serif" font-size="${Math.round(W / 30)}" fill="#e9e1d5" fill-opacity="0.35">${label} placeholder ${aw}:${ah}</text>
    </svg>`;
    const buf = await sharp(Buffer.from(svg)).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
    const name = `${String(i + 1).padStart(2, '0')}-placeholder.jpg`;
    writeFileSync(join(root, genre, name), buf);
    console.log(genre, name, `${W}x${H}`);
  }
}
