import type { ReactElement } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import DetailArray from '@/components/detailArray';
import DetailProperties from '@/components/detailProperties';
import ItemDetailDLC from '@/components/itemDetailDLC';
import { games, getItemsByGame } from '@/data/api';
import type { Item } from '@/types/items';
import '@/styles/ItemDetail.css';

// Ligne de la fiche : libellé au-dessus de la valeur sur mobile, à côté à partir de 768 px.
const ROW = 'item-detail__row grid-cols-[minmax(0,1fr)] gap-[4px] md:grid-cols-[210px_minmax(0,1fr)] md:gap-[20px]';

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
        <li key={key} className={ROW}>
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
        <li key={key} className={ROW}>
          <span className="item-detail__key">{detailsTitle}</span>
          <div className="item-detail__vals">
            <DetailProperties detail={value} />
          </div>
        </li>,
      ];
    } else {
      details = [
        ...details,
        <li key={key} className={`${ROW} item-detail__row--${key}`}>
          <span className="item-detail__key">{detailsTitle}</span>
          <span className="item-detail__vals">{value}</span>
        </li>,
      ];
    }
  }
  // Variables lues par ItemDetail.css : retrait des lignes et mise en forme de la description.
  return <ul className="item-detail__rows [--row-pad:12px] [--desc-pad:24px] [--desc-size:18px] md:[--row-pad:24px] md:[--desc-pad:34px] md:[--desc-size:21px]"> {details} </ul>;
}

// Pré-génère au build une fiche par objet, pour les deux jeux.
export async function generateStaticParams() {
  const lists = await Promise.all(games.map((game) => getItemsByGame(game)));
  return lists.flat().map((item) => ({ game: item.game, slug: item.slug }));
}

async function ItemDetail({
  params,
}: {
  params: Promise<{ game: string; slug: string }>;
}) {
  const { game, slug } = await params;
  const selectGame = games.find((elt) => elt === game);
  if (selectGame === undefined) {
    notFound();
  }
  const gameItems = await getItemsByGame(selectGame);
  const item = gameItems.find((elt) => elt.slug === slug);
  if (item === undefined) {
    notFound();
  }
  return (
    <main className="item-detail appear px-[16px] pb-[56px] md:px-[32px] md:pb-[80px] grid grid-cols-1 [grid-template-areas:'back'_'frame'_'title'_'content'] xl:grid-cols-2 xl:grid-rows-[auto_auto_1fr] xl:[grid-template-areas:'back_back'_'frame_title'_'frame_content']">
      <h1 className="item-detail__title">{item.name}</h1>
      <div className="item-detail__frame mb-[24px] md:mb-0">
        <img className="item-detail__img" src={item.image} alt={item.name} />
      </div>
      <section className="item-detail__content">
        <DetailsItem item={item} />
      </section>
      <Link className="item-detail__back mt-[20px] mb-[12px] md:mt-[28px] md:mb-[20px]" href={'/encyclopedia'}> Back </Link>
    </main>
  );
}

export default ItemDetail;
