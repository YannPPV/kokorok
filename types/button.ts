export type ButtonCategoryType = {
  categories: string[];
  setSelectCategorie: React.Dispatch<React.SetStateAction<string>>;
  selectCategorie: string;
};

export type ButtonGameSelectionType = {
  games: string[];
  selectGame: string;
  setSelectGame: React.Dispatch<React.SetStateAction<string>>
};
