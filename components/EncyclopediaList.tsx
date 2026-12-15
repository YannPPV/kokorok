'use client';
import ItemCard from '@/components/ItemCard';
import { filterByName, ITEMS_PER_PAGE } from '@/lib/search';
import type { Item } from '@/types/items';
import { useEffect, useState } from 'react';
import { preconnect } from 'react-dom';

// Boutons et numéro de page : même taille.
const PAGE_SIZE =
  'h-[48px] min-w-[48px] text-[16px] md:h-[54px] md:min-w-[54px] md:text-[17px]';
// Variables lues par Encyclopedia.css pour le panneau « aucun résultat ».
const EMPTY_STATE =
  '[--empty-pad:112px_16px_40px] [--empty-size:18px] [--empty-icon-y:32px] [--empty-icon-size:64px] ' +
  'md:[--empty-pad:148px_24px_64px] md:[--empty-size:22px] md:[--empty-icon-y:64px] md:[--empty-icon-size:72px]';

// Écrit la recherche (q) et la page dans l'adresse sans recharger ni appeler le serveur.
// Sur la fiche, le bouton « Back » revient ainsi à la même liste.
function updateUrl(query: string, page: number) {
  const params = new URLSearchParams(window.location.search);
  if (query === '') params.delete('q');
  else params.set('q', query);
  if (page === 1) params.delete('page');
  else params.set('page', String(page));
  const search = params.toString();
  window.history.replaceState(
    null,
    '',
    `${window.location.pathname}${search ? `?${search}` : ''}`,
  );
}

// Recherche par nom et pagination : le filtrage se fait dans le navigateur.
// La liste reçue dépend déjà du jeu et de la catégorie choisis dans l'adresse.
function EncyclopediaList({
  items,
  initialQuery,
  initialPage,
}: {
  items: Item[];
  initialQuery: string;
  initialPage: number;
}) {
  const [inputFilter, setInputFilter] = useState(initialQuery);
  const [numPage, setNumPage] = useState(initialPage);

  // Mémorise qu'on est passé par la liste : le bouton « Back » de la fiche peut alors revenir en arrière.
  useEffect(() => {
    sessionStorage.setItem('kokorok-list-visited', '1');
  }, []);

  function goToPage(page: number) {
    setNumPage(page);
    updateUrl(inputFilter, page);
  }

  // Ouvre à l'avance la connexion vers le serveur des images.
  preconnect('https://api.hyrule-compendium.com');

  const itemsSort = filterByName(items, inputFilter);

  const maxPage = Math.ceil(itemsSort.length / ITEMS_PER_PAGE);
  return (
    <>
      <p className="encyclopedia__label mx-0 mt-[24px] mb-[8px] text-[12px] tracking-[0.18em] md:mt-[36px] md:text-[13px] md:tracking-[0.24em]">
        Item catalog · {itemsSort.length} entries
      </p>

      <div className="encyclopedia__search my-[16px] md:my-[22px]">
        <svg
          className="encyclopedia__search-icon left-[18px] md:left-[22px]"
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="8.5"
            cy="8.5"
            r="5.5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path d="M13 13 L17.5 17.5" stroke="currentColor" strokeWidth="1.6" />
        </svg>
        <input
          id="item-search"
          className="encyclopedia__input min-h-[52px] py-0 pr-[20px] pl-[54px] text-[17.8px] leading-[normal] md:min-h-[60px] md:pl-[62px] md:text-[18px]"
          aria-label="Search items by name"
          value={inputFilter}
          onChange={(e) => {
            setInputFilter(e.target.value);
            setNumPage(1);
            updateUrl(e.target.value, 1);
          }}
        />
      </div>

      <div className="encyclopedia__grid grid grid-cols-2 gap-3.5 md:grid-cols-3 xl:grid-cols-4 xl:gap-5">
        {itemsSort
          .slice((numPage - 1) * ITEMS_PER_PAGE, numPage * ITEMS_PER_PAGE)
          .map((item, index) => (
            <ItemCard item={item} index={index} key={item.slug} />
          ))}
      </div>

      <nav
        className="encyclopedia__pages mt-[24px] md:mt-[30px]"
        aria-label="Pages"
      >
        {numPage > 1 && (
          <button
            className={`encyclopedia__page-btn ${PAGE_SIZE}`}
            aria-label="Previous page"
            onClick={() => goToPage(numPage - 1)}
          >
            {' '}
            {'<'}{' '}
          </button>
        )}
        <span
          className={`encyclopedia__status ${PAGE_SIZE} ${EMPTY_STATE}`}
          aria-live="polite"
        >
          {itemsSort.length === 0
            ? 'There is nothing here, try another research'
            : `${numPage} / ${maxPage}`}
        </span>
        {numPage < maxPage && (
          <button
            className={`encyclopedia__page-btn ${PAGE_SIZE}`}
            aria-label="Next page"
            onClick={() => goToPage(numPage + 1)}
          >
            {'>'}{' '}
          </button>
        )}
      </nav>
    </>
  );
}

export default EncyclopediaList;
