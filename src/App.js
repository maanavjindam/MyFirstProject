import React from 'react';
import GameCanvas from './components/GameCanvas';

export default function App(){
  return (
    <div className="app-shell">
      <div className="game-container">
        <GameCanvas />
      </div>
    </div>
  )
}
