import { Suspense } from 'react';
import ButtonCategory from '@/components/buttonCategory';
import EncyclopediaList from '@/components/EncyclopediaList';
import GameSelection from '@/components/gameSelection';
import {
  categories,
  games,
  getItemsByCategory,
  getItemsByGame,
} from '@/data/api';
import '@/styles/Encyclopedia.css';
import type { Category, Game } from '@/types/items';

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

// Valide les valeurs de l'adresse : une valeur inconnue donne le choix par défaut.
function toGame(value: string | string[] | undefined): Game {
  return games.find((game) => game === value) ?? 'botw';
}

function toCategory(value: string | string[] | undefined): Category | '' {
  return categories.find((category) => category === value) ?? '';
}

async function EncyclopediaContent({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const selectGame = toGame(params.game);
  const selectCategorie = toCategory(params.category);

  const items =
    selectCategorie === ''
      ? await getItemsByGame(selectGame)
      : await getItemsByCategory(selectGame, selectCategorie);

  return (
    <>
      <div className="encyclopedia__categories" role="group" aria-label="Category">
        <ButtonCategory
          categories={categories}
          selectCategorie={selectCategorie}
          selectGame={selectGame}
        />
      </div>

      <div className="encyclopedia__game" role="group" aria-label="Game">
        <GameSelection
          games={games}
          selectGame={selectGame}
          selectCategorie={selectCategorie}
        />
      </div>

      <EncyclopediaList items={items} key={`${selectGame}-${selectCategorie}`} />
    </>
  );
}

function Encyclopedia({ searchParams }: { searchParams: SearchParams }) {
  return (
    <main className="encyclopedia">
      <h1 className="encyclopedia__title">The Encyclopedia of Hyrule</h1>
      <Suspense
        fallback={<p className="encyclopedia__loading"> Loading... </p>}
      >
        <EncyclopediaContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

export default Encyclopedia;
