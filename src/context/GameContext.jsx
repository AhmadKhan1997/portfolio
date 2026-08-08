import { createContext, useContext, useState } from "react";

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [isGameOpen, setIsGameOpen] = useState(false);

  function openGame() {
    setIsGameOpen(true);
  }

  function closeGame() {
    setIsGameOpen(false);
  }

  return (
    <GameContext.Provider value={{ isGameOpen, openGame, closeGame }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  return useContext(GameContext);
}