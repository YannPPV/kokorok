import Link from "next/link";
import type { ButtonGameSelectionType } from "../types/button";
import "../styles/GameSelection.css";

function GameSelection(gameSelected : ButtonGameSelectionType) {
  const categoryQuery = gameSelected.selectCategorie
    ? `&category=${gameSelected.selectCategorie}`
    : '';
  return (
    <>
      {gameSelected.games.map((game) => (
        <span className="game-selection__option" key={game}>
          <Link
            className="game-selection__label"
            href={`/encyclopedia?game=${game}${categoryQuery}`}
            aria-current={gameSelected.selectGame === game ? 'page' : undefined}
          >
            {game}
          </Link>
        </span>
      ))}
    </>
  );
}

export default GameSelection;
