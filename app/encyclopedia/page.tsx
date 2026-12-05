'use client'
import { useEffect, useState } from 'react';
import ButtonCategory from '@/components/buttonCategory';
import GameSelection from '@/components/gameSelection';
import ItemCard from '@/components/ItemCard';
import items from '@/data/item';
import '@/styles/Encyclopedia.css';
import type { Item } from '@/types/items';

function Encyclopedia() {
  const [gameItems, setGameItems] = useState<Item[]>([]);
  const [inputFilter, setInputFilter] = useState('');
  const [selectGame, setSelectGame] = useState('botw');
  const [selectCategorie, setSelectCategorie] = useState('');
  const [numPage, setNumPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const games = ['botw', 'totk'];
  const nbItems = 20;
  const categories = [
    'creatures',
    'equipment',
    'materials',
    'monsters',
    'treasure',
  ];

  useEffect(() => {
    async function setItems() {
      setLoading(true);
      const Allitems = await items(selectGame);
      setGameItems(Allitems);
      setLoading(false);
    }
    setItems();
  }, [selectGame]);

  useEffect(() => {
    setNumPage(1);
  }, [selectCategorie, selectGame, inputFilter]);

  const itemsSort = gameItems
    .filter((item) =>
      item.name
        .toLocaleLowerCase()
        .includes(inputFilter.toLocaleLowerCase().trim()),
    )
    .filter((item) => item.category.includes(selectCategorie));

  const maxPage = Math.ceil(itemsSort.length / nbItems);
  return (
    <main className="encyclopedia">
      <p className="encyclopedia__label">Item catalog · {itemsSort.length} entries</p>
      <h1 className="encyclopedia__title">The Encyclopedia of Hyrule</h1>

      {loading === true && <p className="encyclopedia__loading"> Loading... </p>}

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
          onChange={(e) => setInputFilter(e.target.value)}
        />
      </div>

      <div className="encyclopedia__categories" role="toolbar" aria-label="Category">
        <ButtonCategory
          categories={categories}
          setSelectCategorie={setSelectCategorie}
          selectCategorie={selectCategorie}
        />
      </div>

      <div className="encyclopedia__game" role="group" aria-label="Game">
        <GameSelection
          games={games}
          selectGame={selectGame}
          setSelectGame={setSelectGame}
        />
      </div>

      <div className="encyclopedia__grid">
        {itemsSort
          .slice((numPage - 1) * nbItems, (numPage - 1) * nbItems + nbItems)
          .map((item) => (
            <ItemCard item={item} key={item.slug} />
          ))}
      </div>

      <nav className="encyclopedia__pages" aria-label="Pages">
        {numPage > 1 && (
          <button className="encyclopedia__page-btn" aria-label="Previous page" onClick={() => setNumPage(numPage - 1)}> {'<'} </button>
        )}
        <span className="encyclopedia__status" aria-live="polite">
          {loading === false &&
            (itemsSort.length === 0
              ? 'There is nothing here, try another research'
              : `${numPage} / ${maxPage}`)}
        </span>
        {numPage < maxPage && (
          <button className="encyclopedia__page-btn" aria-label="Next page" onClick={() => setNumPage(numPage + 1)}>{'>'} </button>
        )}
      </nav>
    </main>
  );
}

export default Encyclopedia;
