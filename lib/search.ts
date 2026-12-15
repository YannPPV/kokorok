import type { Item } from '@/types/items';

// Nombre d'objets par page de l'encyclopédie.
export const ITEMS_PER_PAGE = 12;

// Garde les objets dont le nom contient le texte cherché (sans tenir compte des majuscules).
// Utilisée par le serveur (page valide ?) et par la liste (affichage) : une seule règle.
export function filterByName(items: Item[], query: string): Item[] {
  const search = query.toLocaleLowerCase().trim();
  return items.filter((item) => item.name.toLocaleLowerCase().includes(search));
}
