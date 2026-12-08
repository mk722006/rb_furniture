import type { ImageMetadata } from 'astro';

const files = import.meta.glob<ImageMetadata>('../assets/photos/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
});

/** Returns a local photo from src/assets/photos/ by file name (without extension). */
export function photo(name: string): ImageMetadata {
  const match = Object.entries(files).find(
    ([path]) =>
      path
        .split('/')
        .pop()
        ?.replace(/\.\w+$/, '') === name,
  );
  if (!match) {
    throw new Error(
      `Missing image "${name}" in src/assets/photos/. Run: bash scripts/download-images.sh`,
    );
  }
  return match[1];
}
