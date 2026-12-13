import { useState } from 'react';
import { MOVES, decideRound } from './game.js';

const initialStats = { matches: 0, wins: 0, losses: 0, ties: 0 };

export default function App() {
  const [playerMove, setPlayerMove] = useState(null);
  const [computerMove, setComputerMove] = useState(null);
  const [stats, setStats] = useState(initialStats);
  const [playerHits, setPlayerHits] = useState(0);
  const [computerHits, setComputerHits] = useState(0);
  const [message, setMessage] = useState('Choose your move to start the fight!');
  const [result, setResult] = useState('');
  const [winner, setWinner] = useState('');
  const [round, setRound] = useState(0);

  function play(move) {
    if (winner) return;
    const cpu = MOVES[Math.floor(Math.random() * MOVES.length)];
    const outcome = decideRound(move.id, cpu.id);
    const nextPlayerHits = playerHits + (outcome === 'win' ? 1 : 0);
    const nextComputerHits = computerHits + (outcome === 'lose' ? 1 : 0);
    setPlayerMove(move); setComputerMove(cpu); setResult(outcome); setRound(v => v + 1);
    setPlayerHits(nextPlayerHits); setComputerHits(nextComputerHits);
    setStats(s => ({ matches: s.matches + 1, wins: s.wins + (outcome === 'win' ? 1 : 0), losses: s.losses + (outcome === 'lose' ? 1 : 0), ties: s.ties + (outcome === 'tie' ? 1 : 0) }));
    if (nextPlayerHits >= 5) { setWinner('player'); setMessage('YOU WIN THE FIGHT!'); }
    else if (nextComputerHits >= 5) { setWinner('computer'); setMessage('COMPUTER WINS THE FIGHT!'); }
    else if (outcome === 'win') setMessage('YOU WON THIS ROUND! The computer takes damage.');
    else if (outcome === 'lose') setMessage('YOU LOST THIS ROUND! You take damage.');
    else setMessage('IT IS A TIE! Nobody takes damage.');
  }

  function restart() {
    setPlayerMove(null); setComputerMove(null); setStats(initialStats); setPlayerHits(0); setComputerHits(0);
    setMessage('Choose your move to start the fight!'); setResult(''); setWinner(''); setRound(0);
  }

  return <main className="page">
    <header className="header"><a className="logo" href="#top">RPS <span>FIGHTER</span></a><span className="online"><i/> PLAYER VS COMPUTER</span></header>
    <section className="intro" id="top"><p>THE ULTIMATE HAND BATTLE</p><h1>ROCK PAPER <em>FIGHT!</em></h1><span>Pick your move. Land the hit. Win the battle.</span></section>
    <section className="arena">
      <div className={`fighter left ${result === 'win' ? 'attack' : result === 'lose' ? 'hurt' : ''} ${winner === 'computer' ? 'defeated' : ''}`}>
        <img className="fighter-img" src="/resources/adiyal.png" alt="Player fighter" onError={e => { e.currentTarget.style.display='none'; }}/>
        <div className="fallback">🥷</div><b>YOU</b><small>PLAYER 01</small><div className="health"><span style={{width:`${(5-computerHits)*20}%`}}/></div><small>HP {5-computerHits}/5</small>
      </div>
      <strong className="vs">VS</strong>
      <div className={`fighter right ${result === 'lose' ? 'attack' : result === 'win' ? 'hurt' : ''} ${winner === 'player' ? 'defeated' : ''}`}>
        <img className="fighter-img" src="/resources/thadimadu.png" alt="Computer fighter" onError={e => { e.currentTarget.style.display='none'; }}/>
        <div className="fallback">👹</div><b>COMPUTER</b><small>PLAYER 02</small><div className="health"><span style={{width:`${(5-playerHits)*20}%`}}/></div><small>HP {5-playerHits}/5</small>
      </div>
    </section>
    <section className="game-panel">
      <div className="panel-top"><b>ROUND {round + 1}</b><span>FIRST TO 5 HITS WINS</span></div>
      <div className="moves-display">
        <div><small>YOUR MOVE</small>{playerMove ? <img src={playerMove.image} alt={playerMove.name}/> : <strong>?</strong>}<b>{playerMove?.name || 'Waiting'}</b></div>
        <strong className="result-symbol">{result === 'win' ? '✦' : result === 'lose' ? '✕' : result === 'tie' ? '=' : 'VS'}</strong>
        <div><small>COMPUTER MOVE</small>{computerMove ? <img src={computerMove.image} alt={computerMove.name}/> : <strong>?</strong>}<b>{computerMove?.name || 'Waiting'}</b></div>
      </div>
      <p className={`message ${result}`}>{message}</p>
      <div className="buttons">{MOVES.map(move => <button key={move.id} onClick={() => play(move)} disabled={!!winner}><img src={move.image} alt=""/><span>{move.name}</span></button>)}</div>
      {winner && <div className="winner" role="status">{winner === 'player' ? '🏆 VICTORY! YOU ARE THE FIGHTER!' : '💀 DEFEAT! COMPUTER WINS!'}</div>}
    </section>
    <section className="stats"><div><b>{stats.matches}</b><span>MATCHES</span></div><div><b className="green">{stats.wins}</b><span>WINS</span></div><div><b className="red">{stats.losses}</b><span>LOSSES</span></div><div><b className="blue">{stats.ties}</b><span>TIES</span></div></section>
    <div className="bottom"><p>Rock beats Scissors · Scissors beats Paper · Paper beats Rock</p><button onClick={restart}>↻ RESTART BATTLE</button></div>
    <footer>RPS FIGHTER <span>REACT + VITE CI/CD PRACTICE</span></footer>
  </main>;
}
