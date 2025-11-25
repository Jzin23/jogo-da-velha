import { useState } from 'react';
import Board from './components/boardComponent';

export default function App() {

  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];
  const [fade, setFade] = useState(false);

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    if (nextMove === 0) {
      setFade(true)
      setTimeout(() => {
        setHistory([Array(9).fill(null)]);
        setCurrentMove(0);
        setFade(false);
      }, 400);
    } else {
      setCurrentMove(nextMove)
    }
  }

  const moves = history.map((squares, move, disable = true) => {

    if (move === 0 && history.length === 1) {
      return null;
    }

    const description = move === 0
      ? "Recomeçar"
      : "Ir para o " + move + "º movimento";

    return (
      <li key={move} className='lista move-item'>
        <button onClick={() => jumpTo(move)} className='history'>{description}</button>
      </li>
    );
  });

  return (
    <div className="game">
      <div className={`game-board ${fade ? "fade" : ""}`}>
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
    </div>
  );
}