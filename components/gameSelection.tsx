'use client';
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { ButtonGameSelectionType } from "../types/button";
import "../styles/GameSelection.css";

function GameSelection(gameSelected : ButtonGameSelectionType) {
  const categoryQuery = gameSelected.selectCategorie
    ? `&category=${gameSelected.selectCategorie}`
    : '';
  // Changer de jeu garde la recherche (q) et la page : le serveur ramène à la dernière page si elle n'existe pas.
  const searchParams = useSearchParams();
  const query = searchParams.get('q');
  const page = searchParams.get('page');
  const queryPart = (query ? `&q=${encodeURIComponent(query)}` : '') + (page ? `&page=${encodeURIComponent(page)}` : '');
  return (
    <>
      {gameSelected.games.map((game) => (
        <span className="game-selection__option" key={game}>
          <Link
            className="game-selection__label"
            href={`/encyclopedia?game=${game}${categoryQuery}${queryPart}`}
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
