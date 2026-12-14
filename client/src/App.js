import React, { useState, useCallback } from "react";
import Home from "./components/Home";
import Nav from "./components/Nav";
import CustomCursor from "./components/CustomCursor";
import IntroReveal from "./components/IntroReveal";
import CommandPalette from "./components/CommandPalette";

function App() {
  const [introDone, setIntroDone] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const handleTogglePalette = useCallback(() => {
    setIsPaletteOpen((prev) => !prev);
  }, []);

  const handleClosePalette = useCallback(() => {
    setIsPaletteOpen(false);
  }, []);

  return (
    <>
      <IntroReveal onComplete={handleIntroComplete} />
      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={handleClosePalette}
        onToggle={handleTogglePalette}
      />
      <CustomCursor />
      <Nav onOpenPalette={() => setIsPaletteOpen(true)} />
      <Home introDone={introDone} />
    </>
  );
}

export default App;
