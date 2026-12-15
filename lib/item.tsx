// Fichier plus utilisé : il lisait les JSON locaux (public/data/*.json) côté navigateur.
// Les données viennent maintenant de l'API Hyrule Compendium, via data/api.ts (appels serveur mis en cache).
// Gardé pour l'historique de la migration, à supprimer quand elle sera validée.
async function items(game : string) {
  const response = await fetch(`/data/${game}.json`)
  const AllItems = await response.json()
  return AllItems
}

export default items