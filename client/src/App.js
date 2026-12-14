import React, { useState, useCallback } from "react";
import Home from "./components/Home";
import Nav from "./components/Nav";
import CustomCursor from "./components/CustomCursor";
import IntroReveal from "./components/IntroReveal";

function App() {
  const [introDone, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <>
      <IntroReveal onComplete={handleIntroComplete} />
      <CustomCursor />
      <Nav />
      <Home introDone={introDone} />
    </>
  );
}

export default App;
