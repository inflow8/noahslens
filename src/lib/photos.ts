import type { ImageMetadata } from 'astro';
import sharp from 'sharp';
import overridesJson from '../photos/photos.json';
import { site, type GenreSlug } from '../site.config';

type Override = {
  caption?: string;
  alt?: string;
  hero?: boolean;
  door?: boolean;
  hide?: boolean;
};

export type Photo = {
  id: string;            // 'people/01-kauai-2024.jpg'
  genre: GenreSlug;
  file: string;          // '01-kauai-2024.jpg'
  image: ImageMetadata;
  caption: string;       // 'Kauai, 2024'
  alt: string;
  ratio: number;         // width / height
  orientation: 'landscape' | 'portrait' | 'square';
  tone: string;          // dominant color, shown while the image loads
  hero: boolean;
  door: boolean;
};

const overrides = overridesJson as Record<string, Override | string>;

const files = import.meta.glob<{ default: ImageMetadata }>(
  '../photos/*/*.{jpg,jpeg,JPG,JPEG,png,webp,avif}',
  { eager: true },
);

/** '03-north-shore-2024.jpg' -> 'North Shore, 2024' */
export function captionFromFilename(file: string): string {
  let base = file.replace(/\.[^.]+$/, '');
  base = base.replace(/^\d+[-_ ]*/, '');          // leading order number
  const year = base.match(/[-_ ](\d{4})$/);
  if (year) base = base.slice(0, -year[0].length);
  base = base.replace(/[-_]+/g, ' ').trim();
  if (!base) return year ? year[1] : '';
  base = base.split(' ').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  return year ? `${base}, ${year[1]}` : base;
}

const toneCache = new Map<string, string>();

async function dominantTone(image: ImageMetadata): Promise<string> {
  const fsPath = (image as ImageMetadata & { fsPath?: string }).fsPath;
  if (!fsPath) return '#211C18';
  const cached = toneCache.get(fsPath);
  if (cached) return cached;
  try {
    const { dominant } = await sharp(fsPath).stats();
    // Pull the tone toward the lacquer so a bright image doesn't flash.
    const mix = (c: number) => Math.round(c * 0.3 + 0x1a * 0.7);
    const hex = '#' + [dominant.r, dominant.g, dominant.b].map((c) => mix(c).toString(16).padStart(2, '0')).join('');
    toneCache.set(fsPath, hex);
    return hex;
  } catch {
    return '#211C18';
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
    const caption = ov.caption ?? captionFromFilename(file);
    list.push({
      id,
      genre: genre as GenreSlug,
      file,
      image,
      caption,
      alt: ov.alt ?? (caption ? `${caption}. Photograph by ${site.name}.` : `Photograph by ${site.name}.`),
      ratio,
      orientation: ratio > 1.05 ? 'landscape' : ratio < 0.95 ? 'portrait' : 'square',
      tone: await dominantTone(image),
      hero: !!ov.hero,
      door: !!ov.door,
    });
  }

  list.sort((a, b) => a.file.localeCompare(b.file, undefined, { numeric: true }));
  all = list;
  return list;
}

export async function getGenre(genre: GenreSlug): Promise<Photo[]> {
  return (await getPhotos()).filter((p) => p.genre === genre);
}

export async function getHero(): Promise<Photo | undefined> {
  const photos = await getPhotos();
  return photos.find((p) => p.hero) ?? photos.find((p) => p.orientation === 'landscape') ?? photos[0];
}

export async function getDoor(genre: GenreSlug): Promise<Photo | undefined> {
  const photos = await getGenre(genre);
  return photos.find((p) => p.door) ?? photos[0];
}
