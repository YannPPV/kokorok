export type Shrine = {
  name: string;
  puzzle: string; // nom de l'épreuve du sanctuaire
};

// Une région de BOTW, telle que renvoyée par l'API.
export type Region = {
  name: string;
  shrines: Shrine[];
  dlc_shrines: Shrine[];
  settlements: string[];
};
