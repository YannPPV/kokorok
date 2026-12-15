import { cacheLife } from 'next/cache';
import { slugify } from './slug';
import type { ApiItem, Category, Game, Item } from '@/types/items';
import type { Region } from '@/types/regions';

const API_URL = 'https://api.hyrule-compendium.com/v3/compendium';
const REGIONS_URL = 'https://api.hyrule-compendium.com/v3/regions/all';

// Forme de la réponse de l'API : les objets sont dans la clé `data`.
type ApiResponse = { data: ApiItem[] };
type RegionsResponse = { data: Region[] };

export const games: Game[] = ['botw', 'totk'];
export const categories: Category[] = [
  'creatures',
  'equipment',
  'materials',
  'monsters',
  'treasure',
];

// Appelle l'API, vérifie la réponse et ajoute `game` et `slug` à chaque objet.
async function fetchItems(url: string, game: Game): Promise<Item[]> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Hyrule Compendium API error: ${response.status}`);
  }
  const json: ApiResponse = await response.json();
  return json.data.map((item) => ({
    ...item,
    game,
    slug: slugify(item.name),
  }));
}

// Endpoint 1 : tous les objets d'un jeu. Mis en cache pendant plusieurs jours.
export async function getItemsByGame(game: Game): Promise<Item[]> {
  'use cache';
  cacheLife('days');
  return fetchItems(`${API_URL}/all?game=${game}`, game);
}

// Endpoint 2 : les objets d'une catégorie d'un jeu. Une entrée de cache par couple (jeu, catégorie).
export async function getItemsByCategory(
  game: Game,
  category: Category,
): Promise<Item[]> {
  'use cache';
  cacheLife('days');
  return fetchItems(`${API_URL}/category/${category}?game=${game}`, game);
}

// Endpoint 3 : les régions de BOTW (l'API n'en a pas pour TOTK).
export async function getRegions(): Promise<Region[]> {
  'use cache';
  cacheLife('days');
  const response = await fetch(REGIONS_URL);
  if (!response.ok) {
    throw new Error(`Hyrule Compendium API error: ${response.status}`);
  }
  const json: RegionsResponse = await response.json();
  return json.data;
}
