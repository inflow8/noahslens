import type { ImageMetadata } from 'astro';
import sharp from 'sharp';
import overridesJson from '../photos/photos.json';
import { site, type GenreSlug } from '../site.config';

type Override = { alt?: string; hero?: boolean; door?: boolean; hide?: boolean };

export type Photo = {
  id: string;            // 'people/03a-winter.jpg'
  genre: GenreSlug;
  file: string;
  image: ImageMetadata;
  order: number;         // 3
  slot: string;          // 'a', 'b' or ''
  theme: string;         // 'Winter'
  alt: string;
  ratio: number;
  orientation: 'landscape' | 'portrait' | 'square';
  tone: string;          // shown while the image loads
  hero: boolean;
  door: boolean;
};

export type Row = { kind: 'pair'; photos: [Photo, Photo] } | { kind: 'single'; photo: Photo };

const overrides = overridesJson as Record<string, Override | string>;

const files = import.meta.glob<{ default: ImageMetadata }>(
  '../photos/*/*.{jpg,jpeg,JPG,JPEG,png,webp,avif}',
  { eager: true },
);

/** '03a-black-rock-city.jpg' -> { order: 3, slot: 'a', theme: 'Black Rock City' } */
export function parseFilename(file: string) {
  const base = file.replace(/\.[^.]+$/, '');
  const m = base.match(/^(\d+)([a-z])?(?:[-_ ]+(.*))?$/i);
  const order = m ? parseInt(m[1], 10) : Number.MAX_SAFE_INTEGER;
  const slot = m?.[2]?.toLowerCase() ?? '';
  const raw = (m ? m[3] : base) ?? '';
  const theme = raw
    .replace(/[-_]+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
  return { order, slot, theme };
}

const toneCache = new Map<string, string>();

async function dominantTone(image: ImageMetadata): Promise<string> {
  const fsPath = (image as ImageMetadata & { fsPath?: string }).fsPath;
  if (!fsPath) return '#211c18';
  const cached = toneCache.get(fsPath);
  if (cached) return cached;
  try {
    const { dominant } = await sharp(fsPath).stats();
    const mix = (c: number) => Math.round(c * 0.3 + 0x1a * 0.7);
    const hex = '#' + [dominant.r, dominant.g, dominant.b].map((c) => mix(c).toString(16).padStart(2, '0')).join('');
    toneCache.set(fsPath, hex);
    return hex;
  } catch {
    return '#211c18';
  }
}

let all: Photo[] | null = null;

export async function getPhotos(): Promise<Photo[]> {
  if (all) return all;
  const genres = new Set<string>(site.genres.map((g) => g.slug));
  const list: Photo[] = [];

  for (const [path, mod] of Object.entries(files)) {
    const m = path.match(/\.\.\/photos\/([^/]+)\/([^/]+)$/);
    if (!m) continue;
    const [, genre, file] = m;
    if (!genres.has(genre)) continue;
    const id = `${genre}/${file}`;
    const o = overrides[id];
    const ov: Override = o && typeof o === 'object' ? o : {};
    if (ov.hide) continue;

    const image = mod.default;
    const ratio = image.width / image.height;
    const { order, slot, theme } = parseFilename(file);
    list.push({
      id,
      genre: genre as GenreSlug,
      file,
      image,
      order,
      slot,
      theme,
      alt: ov.alt ?? (theme ? `${theme}. Photograph by ${site.name}.` : `Photograph by ${site.name}.`),
      ratio,
      orientation: ratio > 1.05 ? 'landscape' : ratio < 0.95 ? 'portrait' : 'square',
      tone: await dominantTone(image),
      hero: !!ov.hero,
      door: !!ov.door,
    });
  }

  list.sort((a, b) => a.order - b.order || a.slot.localeCompare(b.slot) || a.file.localeCompare(b.file));
  all = list;
  return list;
}

export async function getGenre(genre: GenreSlug): Promise<Photo[]> {
  return (await getPhotos()).filter((p) => p.genre === genre);
}

/** Photographs grouped into rows: files sharing a number hang together. */
export async function getRows(genre: GenreSlug): Promise<Row[]> {
  const photos = await getGenre(genre);
  const rows: Row[] = [];
  for (let i = 0; i < photos.length; i++) {
    const p = photos[i];
    const next = photos[i + 1];
    if (p.slot && next && next.order === p.order && next.slot) {
      rows.push({ kind: 'pair', photos: [p, next] });
      i++;
    } else {
      rows.push({ kind: 'single', photo: p });
    }
  }
  return rows;
}

export async function getHero(): Promise<Photo | undefined> {
  const photos = await getPhotos();
  return photos.find((p) => p.hero) ?? photos.find((p) => p.orientation === 'landscape') ?? photos[0];
}

export async function getDoor(genre: GenreSlug): Promise<Photo | undefined> {
  const photos = await getGenre(genre);
  return photos.find((p) => p.door) ?? photos[0];
}
