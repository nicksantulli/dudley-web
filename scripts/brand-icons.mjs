// Render the mark into the existing browser, installer and app catalog formats.
import sharp from 'sharp';
import { writeFile, readFile } from 'node:fs/promises';
const file = 'public/assets/agency/dudley.svg';
const source = await readFile(file);
const art = () => sharp(source, { density: 960 });
const clear = { r: 0, g: 0, b: 0, alpha: 0 };
const png = (size) =>
  art()
    .resize(size, size, { fit: 'contain', background: clear })
    .png()
    .toBuffer();
const save = (name, data) => writeFile('public/assets/' + name, data);
await save('dudley-mark.svg', source);
await save('dudley-mark-logo.png', await png(360));
await save(
  'dudley-mark-header.webp',
  await art()
    .resize(324, 180, { fit: 'contain', background: clear })
    .webp({ lossless: true })
    .toBuffer(),
);
for (const size of [16, 32, 192, 512]) {
  const icon = await png(size);
  await save(
    'favicon-' + (size <= 32 ? size + 'x' + size : size) + '.png',
    icon,
  );
  if (size === 32) await save('agency/icon-32.png', icon);
}
const tile = await art()
  .resize(138, 138, { fit: 'contain', background: '#faf5e9' })
  .extend({ top: 21, right: 21, bottom: 21, left: 21, background: '#faf5e9' })
  .png()
  .toBuffer();
await save('apple-touch-icon.png', tile);
await save('agency/touch.png', tile);

// Legacy ICO directory with PNG payloads, as used by the existing site.
const sizes = [16, 32, 48];
const frames = await Promise.all(sizes.map(png));
const directory = Buffer.alloc(6 + sizes.length * 16);
directory.writeUInt16LE(1, 2);
directory.writeUInt16LE(sizes.length, 4);
let offset = directory.length;
sizes.forEach((size, i) => {
  const at = 6 + i * 16;
  directory[at] = directory[at + 1] = size;
  directory.writeUInt16LE(1, at + 4);
  directory.writeUInt16LE(32, at + 6);
  directory.writeUInt32LE(frames[i].length, at + 8);
  directory.writeUInt32LE(offset, at + 12);
  offset += frames[i].length;
});
await writeFile('public/favicon.ico', Buffer.concat([directory, ...frames]));
