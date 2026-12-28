import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Zap, RotateCcw } from "lucide-react";
import { playTone, playWinChord, playLossTone } from "./soundFx";

const ReflexDuelGame = ({ onResult, soundEnabled }) => {
  const [phase, setPhase] = useState("idle"); // idle | waiting | ready | early | done
  const [userMs, setUserMs] = useState(null);
  const [aiMs, setAiMs] = useState(null);
  const [bestMs, setBestMs] = useState(null);
  const [headline, setHeadline] = useState("Test your reflexes head-to-head against Nirbhay AI.");

  const startStampRef = useRef(0);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  const startRound = () => {
    clearTimeout(timerRef.current);
    setPhase("waiting");
    setUserMs(null);
    setAiMs(null);
    setHeadline("Hold steady... wait for Signal Vermilion.");
    if (soundEnabled) playTone(260, 0.06, "sine", 0.04);

    const delay = 1400 + Math.floor(Math.random() * 2300);
    timerRef.current = setTimeout(() => {
      startStampRef.current = performance.now();
      setPhase("ready");
      setHeadline("NOW! STRIKE!");
      if (soundEnabled) playTone(880, 0.08, "triangle", 0.07);
    }, delay);
  };

  const handlePadClick = () => {
    if (phase === "idle" || phase === "done" || phase === "early") {
      startRound();
      return;
    }

    if (phase === "waiting") {
      clearTimeout(timerRef.current);
      setPhase("early");
      setHeadline("False start! Jumped before the signal. Click to retry.");
      if (soundEnabled) playLossTone();
      return;
    }

    if (phase === "ready") {
      const reaction = Math.max(85, Math.round(performance.now() - startStampRef.current));
      // Nirbhay AI clocks realistic human-competitive reaction times (195ms - 310ms)
      const botReaction = 195 + Math.floor(Math.random() * 115);

      setUserMs(reaction);
      setAiMs(botReaction);
      setBestMs((prev) => (prev === null || reaction < prev ? reaction : prev));
      setPhase("done");

      if (reaction < botReaction) {
        const speedBonus = Math.max(15, Math.round((botReaction - reaction) * 0.8));
        const pts = 70 + speedBonus;
        setHeadline(`Faster by ${botReaction - reaction}ms! You beat Nirbhay AI (+${pts} pts).`);
        if (soundEnabled) playWinChord();
        onResult({ outcome: "win", points: pts, game: "Reflex Duel" });
      } else if (reaction === botReaction) {
        setHeadline("Dead heat to the exact millisecond! (+35 pts)");
        if (soundEnabled) playTone(440, 0.14, "triangle", 0.06);
        onResult({ outcome: "draw", points: 35, game: "Reflex Duel" });
      } else {
        setHeadline(`Nirbhay AI edged you out by ${reaction - botReaction}ms. Try again!`);
        if (soundEnabled) playLossTone();
        onResult({ outcome: "loss", points: 0, game: "Reflex Duel" });
      }
    }
  };

  const padBg =
    phase === "ready"
      ? "#ff4d2d"
      : phase === "waiting"
        ? "rgba(230, 184, 122, 0.1)"
        : phase === "early"
          ? "rgba(255, 77, 45, 0.12)"
          : "var(--bg-main)";

  const padBorder =
    phase === "ready"
      ? "#ff4d2d"
      : phase === "waiting"
        ? "var(--secondary)"
        : "var(--glass-border)";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.35rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
        <span className="font-mono-meta" style={{ fontSize: "0.72rem", color: "var(--secondary)" }}>
          PERSONAL BEST: {bestMs !== null ? `${bestMs} MS` : "—"}
        </span>
        <button type="button" onClick={startRound} className="mini-mode-btn">
          <RotateCcw size={13} /> New Round
        </button>
      </div>

      {/* Interactive Strike Pad */}
      <motion.button
        type="button"
        onMouseDown={handlePadClick}
        whileTap={{ scale: 0.985 }}
        style={{
          width: "100%",
          minHeight: "235px",
          borderRadius: "14px",
          background: padBg,
          border: `1.5px solid ${padBorder}`,
          color: phase === "ready" ? "#0b0b0a" : "var(--text-primary)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.85rem",
          padding: "2rem",
          cursor: "pointer",
          transition: "background 0.12s ease, border-color 0.12s ease",
        }}
      >
        <Zap
          size={32}
          style={{
            color:
              phase === "ready"
                ? "#0b0b0a"
                : phase === "waiting"
                  ? "var(--secondary)"
                  : "var(--primary)",
          }}
        />
        <div
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(1.35rem, 3vw, 1.85rem)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            textAlign: "center",
          }}
        >
          {phase === "idle" && "Click to Start Duel"}
          {phase === "waiting" && "Wait for Signal..."}
          {phase === "ready" && "CLICK NOW!"}
          {phase === "early" && "Too Early!"}
          {phase === "done" && `${userMs} ms`}
        </div>
        <span
          className="font-mono-meta"
          style={{
            fontSize: "0.72rem",
            color: phase === "ready" ? "#0b0b0a" : "var(--text-secondary)",
            textAlign: "center",
          }}
        >
          {phase === "done"
            ? `YOU: ${userMs}MS  •  NIRBHAY AI: ${aiMs}MS  •  CLICK TO PLAY AGAIN`
            : headline}
        </span>
      </motion.button>

      {/* Head-to-Head Readout */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
        <div
          style={{
            padding: "0.85rem 1rem",
            borderRadius: "10px",
            background: "var(--bg-main)",
            border: "1px solid var(--glass-border)",
          }}
        >
          <span className="font-mono-meta" style={{ fontSize: "0.66rem", display: "block" }}>
            YOUR REFLEX
          </span>
          <span style={{ fontFamily: "var(--font-heading)", fontSize: "1.35rem", fontWeight: 600, color: "var(--primary)" }}>
            {userMs !== null ? `${userMs} ms` : "—"}
          </span>
        </div>
        <div
          style={{
            padding: "0.85rem 1rem",
            borderRadius: "10px",
            background: "var(--bg-main)",
            border: "1px solid var(--glass-border)",
          }}
        >
          <span className="font-mono-meta" style={{ fontSize: "0.66rem", display: "block" }}>
            NIRBHAY AI
          </span>
          <span style={{ fontFamily: "var(--font-heading)", fontSize: "1.35rem", fontWeight: 600, color: "var(--secondary)" }}>
            {aiMs !== null ? `${aiMs} ms` : "—"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ReflexDuelGame;
