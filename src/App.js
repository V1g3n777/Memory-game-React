import React, { useState } from "react";
import { MemoryGame } from "./components/MemoryGame";
import "./App.css";

function App() {
  const [cardCount, setCardCount] = useState(null);

  if (cardCount) {
    return (
      <MemoryGame cardCount={cardCount} onGoBack={() => setCardCount(null)} />
    );
  }

  return(
    <div className="App">
      <div className="menu"> 
        <h1>Memory game</h1>
        <p>Select Difficulty</p>

        <div className="difficulty-buttons">
            <button onClick={() => setCardCount(6)}>6 Cards (3 pairs)</button>
            <button onClick={() => setCardCount(10)}>10 Cards (5 pairs)</button>
            <button onClick={() => setCardCount(12)}>12 cards(6 pairs)</button>
        </div>
      </div>
    </div>
  ) 
}

export default App;
