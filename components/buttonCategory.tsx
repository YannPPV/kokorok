'use client';
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { ButtonCategoryType } from "../types/button";
import "../styles/ButtonCategory.css";

// Sous 768 px : 3 boutons par ligne. De 768 à 1279 px : une ligne, largeurs égales.
// À partir de 1280 px : une ligne, grands boutons.
const BUTTON =
  'button-category min-w-0 grow basis-[30%] min-h-[84px] px-[2px] py-[8px] text-[12px] tracking-[0.02em] before:h-[36px] before:w-[36px] ' +
  'md:basis-0 md:min-h-[90px] md:text-[14px] md:tracking-[0.08em] md:before:h-[38px] md:before:w-[38px] ' +
  'xl:grow-0 xl:basis-auto xl:min-w-[136px] xl:min-h-[100px] xl:px-[10px] xl:tracking-[0.18em] xl:text-[15px] xl:before:h-[42px] xl:before:w-[42px]';

function ButtonCategory(
  button : ButtonCategoryType
) {
  // Changer de catégorie garde la recherche (q) mais revient à la page 1 (pas de page dans le lien).
  const query = useSearchParams().get('q');
  const queryPart = query ? `&q=${encodeURIComponent(query)}` : '';
  return (
    <>
      <Link
        className={BUTTON}
        href={`/encyclopedia?game=${button.selectGame}${queryPart}`}
        aria-current={button.selectCategorie === '' ? 'page' : undefined}
      >
        All
      </Link>

      {button.categories.map((categorie) => (
        <span className="button-category__item" key={categorie}>
          <Link
            className={BUTTON}
            data-category={categorie}
            href={`/encyclopedia?game=${button.selectGame}&category=${categorie}${queryPart}`}
            aria-current={button.selectCategorie === categorie ? 'page' : undefined}
          >
            {categorie}
          </Link>
        </span>
      ))}
    </>
  );
}

export default ButtonCategory;
