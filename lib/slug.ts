// lib/slug.ts
export function slugify(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // accents
    .replace(/'/g, '')                                 // apostrophes
    .replace(/\+/g, ' plus ')                          // + → plus
    .replace(/[^a-z0-9]+/g, '-')                       // reste → tiret
    .replace(/^-+|-+$/g, '');
}