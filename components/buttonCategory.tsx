import Link from "next/link";
import type { ButtonCategoryType } from "../types/button";
import "../styles/ButtonCategory.css";

function ButtonCategory(
  button : ButtonCategoryType
) {
  return (
    <>
      <Link
        className="button-category"
        href={`/encyclopedia?game=${button.selectGame}`}
        aria-current={button.selectCategorie === '' ? 'page' : undefined}
      >
        All
      </Link>

      {button.categories.map((categorie) => (
        <span className="button-category__item" key={categorie}>
          <Link
            className="button-category"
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
