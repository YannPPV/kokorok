// Une liste de la région : son titre, puis ses cartes (ou un message s'il n'y en a pas).
// Sert aux sanctuaires, aux sanctuaires du DLC et aux villages.

// Listes de cartes : 1 colonne sur mobile, 2 à partir de 768 px.
// Texte plus grand à partir de 1280 px (classes xl:text-…).
const HEADING = 'regions__heading text-[12px] xl:text-[14px]';
const EMPTY = 'regions__empty xl:text-[18px]';
const CARDS = 'regions__cards text-[14px] xl:text-[16px] grid grid-cols-1 gap-2.5 md:grid-cols-2 md:gap-3';

// detail : seconde ligne de la carte (l'épreuve d'un sanctuaire), absente pour un village.
type Card = { name: string; detail?: string };
type Props = { title: string; cards: Card[]; dlc?: boolean };

function CardList({ title, cards, dlc }: Props) {
  return (
    <>
      <h3 className={dlc ? `${HEADING} regions__heading--dlc` : HEADING}>{title}</h3>
      {cards.length === 0 ? (
        <p className={EMPTY}>None in this region.</p>
      ) : (
        <ul className={CARDS}>
          {cards.map((card) => (
            <li className={dlc ? 'regions__card regions__card--dlc' : 'regions__card'} key={card.name}>
              <strong className="regions__name">{card.name}</strong>
              {card.detail && <span className="regions__puzzle">{card.detail}</span>}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default CardList;
