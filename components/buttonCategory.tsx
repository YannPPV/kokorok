import Link from "next/link";
import type { ButtonCategoryType } from "../types/button";
import "../styles/ButtonCategory.css";

// Boutons réduits sous 768 px ; sous 1280 px ils ne rétrécissent pas, la barre défile.
const BUTTON =
  'button-category shrink-0 min-h-[84px] min-w-[96px] tracking-[0.14em] before:h-[30px] before:w-[30px] ' +
  'md:min-h-[100px] md:min-w-[136px] md:tracking-[0.18em] md:before:h-[34px] md:before:w-[34px] xl:shrink';

function ButtonCategory(
  button : ButtonCategoryType
) {
  return (
    <>
      <Link
        className={BUTTON}
        href={`/encyclopedia?game=${button.selectGame}`}
        aria-current={button.selectCategorie === '' ? 'page' : undefined}
      >
        All
      </Link>

      {button.categories.map((categorie) => (
        <span className="button-category__item" key={categorie}>
          <Link
            className={BUTTON}
            data-category={categorie}
            href={`/encyclopedia?game=${button.selectGame}&category=${categorie}`}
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
