'use client';
import { useState } from 'react';
import ItemCard from '@/components/ItemCard';
import type { Item } from '@/types/items';

const nbItems = 12;

// Recherche par nom et pagination : ces deux états restent dans le navigateur.
// La liste reçue dépend déjà du jeu et de la catégorie choisis dans l'adresse.
function EncyclopediaList({ items }: { items: Item[] }) {
  const [inputFilter, setInputFilter] = useState('');
  const [numPage, setNumPage] = useState(1);

  const itemsSort = items.filter((item) =>
    item.name
      .toLocaleLowerCase()
      .includes(inputFilter.toLocaleLowerCase().trim()),
  );

  const maxPage = Math.ceil(itemsSort.length / nbItems);
  return (
    <>
      <p className="encyclopedia__label">Item catalog · {itemsSort.length} entries</p>

      <div className="encyclopedia__search">
        <svg
          className="encyclopedia__search-icon"
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M13 13 L17.5 17.5" stroke="currentColor" strokeWidth="1.6" />
        </svg>
        <input
          id="item-search"
          className="encyclopedia__input"
          aria-label="Search items by name"
          value={inputFilter}
          onChange={(e) => {
            setInputFilter(e.target.value);
            setNumPage(1);
          }}
        />
      </div>

      <div className="encyclopedia__grid grid grid-cols-2 gap-3.5 md:grid-cols-3 xl:grid-cols-4 xl:gap-5">
        {itemsSort
          .slice((numPage - 1) * nbItems, numPage * nbItems)
          .map((item) => (
            <ItemCard item={item} key={item.slug} />
          ))}
      </div>

      <nav className="encyclopedia__pages" aria-label="Pages">
        {numPage > 1 && (
          <button className="encyclopedia__page-btn" aria-label="Previous page" onClick={() => setNumPage(numPage - 1)}> {'<'} </button>
        )}
        <span className="encyclopedia__status" aria-live="polite">
          {itemsSort.length === 0
            ? 'There is nothing here, try another research'
            : `${numPage} / ${maxPage}`}
        </span>
        {numPage < maxPage && (
          <button className="encyclopedia__page-btn" aria-label="Next page" onClick={() => setNumPage(numPage + 1)}>{'>'} </button>
        )}
      </nav>
    </>
  );
}

export default EncyclopediaList;
