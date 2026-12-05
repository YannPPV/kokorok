import type { ButtonGameSelectionType } from "../types/button";
import "../styles/GameSelection.css";

function GameSelection(gameSelected : ButtonGameSelectionType) {
  return (
    <>
      {gameSelected.games.map((game) => (
        <span className="game-selection__option" key={game}>
          <input
            className="game-selection__input"
            type="checkbox"
            value={game}
            id={game}
            checked={gameSelected.selectGame === game}
            onChange={(e) => gameSelected.setSelectGame(e.target.value)}
          />
          <label className="game-selection__label" htmlFor={game}> {game} </label>
        </span>
      ))}
    </>
  );
}

export default GameSelection;
