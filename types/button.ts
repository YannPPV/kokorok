import type { Category, Game } from './items';

export type ButtonCategoryType = {
  categories: Category[];
  selectCategorie: Category | '';
  selectGame: Game;
};

export type ButtonGameSelectionType = {
  games: Game[];
  selectGame: Game;
  selectCategorie: Category | '';
};
