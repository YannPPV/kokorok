import ButtonCategory from '@/components/buttonCategory';
import EncyclopediaList from '@/components/EncyclopediaList';
import GameSelection from '@/components/gameSelection';
import Ripple from '@/components/ripple';
import {
  categories,
  games,
  getItemsByCategory,
  getItemsByGame,
} from '@/lib/api';
import { filterByName, ITEMS_PER_PAGE } from '@/lib/search';
import '@/styles/Encyclopedia.css';
import type { Category, Game } from '@/types/items';
import { notFound, redirect } from 'next/navigation';
import { Suspense } from 'react';

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

// Valide les valeurs de l'adresse : une valeur inconnue donne le choix par défaut.
function toGame(value: string | string[] | undefined): Game {
  return games.find((game) => game === value) ?? 'botw';
}

function toCategory(value: string | string[] | undefined): Category | '' {
  return categories.find((category) => category === value) ?? '';
}

// Texte de recherche : une seule valeur, limitée à 100 caractères.
function toQuery(value: string | string[] | undefined): string {
  return typeof value === 'string' ? value.slice(0, 100) : '';
}

// Numéro de page : absent = 1 ; un nombre entier supérieur ou égal à 1, sinon page 404.
function toPage(value: string | string[] | undefined): number {
  if (value === undefined) {
    return 1;
  }
  if (typeof value === 'string' && /^[1-9]\d{0,5}$/.test(value)) {
    return Number(value);
  }
  notFound();
}

async function EncyclopediaContent({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const selectGame = toGame(params.game);
  const selectCategorie = toCategory(params.category);
  const query = toQuery(params.q);
  const page = toPage(params.page);

  const items =
    selectCategorie === ''
      ? await getItemsByGame(selectGame)
      : await getItemsByCategory(selectGame, selectCategorie);

  // Page trop grande (ex. changement de jeu avec moins de pages) : on va à la dernière page.
  const lastPage = Math.max(
    1,
    Math.ceil(filterByName(items, query).length / ITEMS_PER_PAGE),
  );
  if (page > lastPage) {
    const target = new URLSearchParams({ game: selectGame });
    if (selectCategorie !== '') target.set('category', selectCategorie);
    if (query !== '') target.set('q', query);
    if (lastPage > 1) target.set('page', String(lastPage));
    redirect(`/encyclopedia?${target}`);
  }

  return (
    <>
      <div
        className="encyclopedia__categories flex-wrap px-0 md:flex-nowrap md:px-[4px]"
        role="group"
        aria-label="Category"
      >
        <ButtonCategory
          categories={categories}
          selectCategorie={selectCategorie}
          selectGame={selectGame}
        />
      </div>

      <div
        className="encyclopedia__game mb-[16px] justify-self-start md:mb-[22px] md:ml-[24px] md:justify-self-end"
        role="group"
        aria-label="Game"
      >
        <GameSelection
          games={games}
          selectGame={selectGame}
          selectCategorie={selectCategorie}
        />
      </div>

      <EncyclopediaList
        items={items}
        initialQuery={query}
        initialPage={page}
        key={`${selectGame}-${selectCategorie}`}
      />
    </>
  );
}

function Encyclopedia({ searchParams }: { searchParams: SearchParams }) {
  return (
    <main className="encyclopedia px-[16px] pb-[56px] grid-cols-[minmax(0,1fr)] [grid-template-areas:'label'_'title'_'game'_'categories'_'search'_'loading'_'grid'_'pages'] md:px-[24px] md:pb-[64px] md:grid-cols-[minmax(0,1fr)_auto] md:[grid-template-areas:'label_.'_'title_game'_'categories_categories'_'search_search'_'loading_loading'_'grid_grid'_'pages_pages'] xl:px-[32px] xl:pb-[72px]">
      <h1 className="encyclopedia__title mt-0 mb-[12px] md:mb-[22px]">
        The Encyclopedia of Hyrule
      </h1>
      <Suspense
        fallback={<p className="encyclopedia__loading"> Loading... </p>}
      >
        <EncyclopediaContent searchParams={searchParams} />
      </Suspense>
      <Ripple />
    </main>
  );
}

export default Encyclopedia;
