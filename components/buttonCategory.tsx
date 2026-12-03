import type { ButtonCategoryType } from "../types/button";
import "../styles/ButtonCategory.css";

function ButtonCategory(
  button : ButtonCategoryType
) {
  return (
    <>
      <button
        className="button-category"
        value={''}
        onClick={(e) => button.setSelectCategorie(e.currentTarget.value)}
        aria-pressed={button.selectCategorie === ''}
      >
        All
      </button>

      {button.categories.map((categorie) => (
        <span className="button-category__item" key={categorie}>
          <button
            className="button-category"
            value={categorie}
            id={categorie}
            onClick={(e) => button.setSelectCategorie(e.currentTarget.value)}
            aria-pressed={button.selectCategorie === categorie}
          >
            {' '}
            {categorie}
          </button>
        </span>
      ))}
    </>
  );
}

export default ButtonCategory;
