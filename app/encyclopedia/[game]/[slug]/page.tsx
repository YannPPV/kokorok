'use client'
import { useEffect, useState, type ReactElement } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import DetailArray from '@/components/detailArray';
import DetailProperties from '@/components/detailProperties';
import ItemDetailDLC from '@/components/itemDetailDLC';
import items from '@/data/item';
import type { Item } from '@/types/items';
import NotFound from '@/app/not-found';
import '@/styles/ItemDetail.css';

function DetailsItem({ item }: { item: Item }) {
  let details: ReactElement[] = [];
  for (const [key, value] of Object.entries(item)) {
    const detailsTitle = key.replaceAll('_', ' ');
    if (
      value === null ||
      value === '' ||
      (Array.isArray(value) && value.length === 0) ||
      ['image', 'name', 'id', 'slug', 'edible'].includes(key)
    ) {
      continue;
    } else if (Array.isArray(value)) {
      details = [
        ...details,
        <li key={key} className="item-detail__row">
          <span className="item-detail__key">{detailsTitle}</span>
          <div className="item-detail__vals">
            <DetailArray element={value} />
          </div>
        </li>,
      ];
    } else if (key === 'dlc' && typeof value === 'boolean') {
      details = [...details, <ItemDetailDLC key={key} detail={value} />];
    } else if (typeof value === 'object') {
      details = [
        ...details,
        <li key={key} className="item-detail__row">
          <span className="item-detail__key">{detailsTitle}</span>
          <div className="item-detail__vals">
            <DetailProperties detail={value} />
          </div>
        </li>,
      ];
    } else {
      details = [
        ...details,
        <li key={key} className={`item-detail__row item-detail__row--${key}`}>
          <span className="item-detail__key">{detailsTitle}</span>
          <span className="item-detail__vals">{value}</span>
        </li>,
      ];
    }
  }
  return <ul className="item-detail__rows"> {details} </ul>;
}

function ItemDetail() {
  const { game, slug } = useParams();
  const [gameItems, setGameItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function renderItem() {
      setLoading(true);
      if (game === undefined || (game !== 'totk' && game !== 'botw')) {
        setLoading(false);
      } else {
        const Allitems = await items(game);
        setGameItems(Allitems);
        setLoading(false);
      }
    }
    renderItem();
  }, [game]);
  const item: Item | undefined = gameItems.find((elt) => elt.slug === slug);
  if (item === undefined && loading === false) {
    return <NotFound />;
  } else if (item === undefined) {
    return (
      loading === true && <p className="encyclopedia__loading"> Loading... </p>
    );
  } else {
    return (
      <main className="item-detail">
        <h1 className="item-detail__title">{item.name}</h1>
        <div className="item-detail__frame">
          <img className="item-detail__img" src={item.image} alt={item.name} />
        </div>
        <section className="item-detail__content">
          <DetailsItem item={item} />
        </section>
        <Link className="item-detail__back" href={'/encyclopedia'}> Back </Link>
      </main>
    );
  }
}

export default ItemDetail;
