import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Play, RotateCcw } from "lucide-react";
import { playTone, playWinChord, playLossTone } from "./soundFx";

const PADS = [
  { id: 0, label: "API", sub: "01", color: "#ff4d2d", freq: 329.63 },
  { id: 1, label: "DB", sub: "02", color: "#e6b87a", freq: 440.0 },
  { id: 2, label: "UI", sub: "03", color: "#38c976", freq: 523.25 },
  { id: 3, label: "AI", sub: "04", color: "#f4f1ea", freq: 659.25 },
];

const TARGET_ROUND = 5;

const CodeMemoryGame = ({ onResult, soundEnabled }) => {
  const [sequence, setSequence] = useState([]);
  const [userIndex, setUserIndex] = useState(0);
  const [activePad, setActivePad] = useState(null);
  const [phase, setPhase] = useState("idle"); // idle | showing | input | failed | cleared
  const [status, setStatus] = useState("Beat Round 5 to defeat Nirbhay AI's memory benchmark.");
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => clearTimers, []);

  const flashPad = useCallback(
    (padId, duration = 360) => {
      setActivePad(padId);
      if (soundEnabled) playTone(PADS[padId].freq, 0.16, "triangle", 0.065);
      const t = setTimeout(() => {
        setActivePad((curr) => (curr === padId ? null : curr));
      }, duration);
      timersRef.current.push(t);
    },
    [soundEnabled]
  );

  const playSequence = useCallback(
    (seq) => {
      clearTimers();
      setPhase("showing");
      setUserIndex(0);
      setStatus(`Round ${seq.length} — watch Nirbhay AI's pattern...`);

      seq.forEach((padId, stepIdx) => {
        const t = setTimeout(() => {
          flashPad(padId, 340);
        }, 480 + stepIdx * 540);
        timersRef.current.push(t);
      });

      const doneTimer = setTimeout(() => {
        setPhase("input");
        setStatus(`Your turn — repeat ${seq.length} signal${seq.length > 1 ? "s" : ""}.`);
      }, 520 + seq.length * 540);
      timersRef.current.push(doneTimer);
    },
    [flashPad]
  );

  const startGame = () => {
    const first = [Math.floor(Math.random() * 4)];
    setSequence(first);
    playSequence(first);
  };

  const handlePadPress = (padId) => {
    if (phase !== "input") return;
    flashPad(padId, 200);

    if (sequence[userIndex] !== padId) {
      setPhase("failed");
      const clearedRounds = Math.max(0, sequence.length - 1);
      setStatus(
        `Signal mismatch on Round ${sequence.length}. Cleared ${clearedRounds} round${clearedRounds === 1 ? "" : "s"}.`
      );
      if (soundEnabled) playLossTone();
      onResult({
        outcome: clearedRounds >= TARGET_ROUND ? "win" : "loss",
        points: clearedRounds * 35,
        game: "Code Memory",
      });
      return;
    }

    const nextIdx = userIndex + 1;
    if (nextIdx === sequence.length) {
      const roundCleared = sequence.length;
      if (roundCleared === TARGET_ROUND) {
        if (soundEnabled) playWinChord();
        onResult({ outcome: "win", points: 180, game: "Code Memory" });
        setStatus(`Benchmark beaten! Round ${roundCleared} cleared (+180 pts). Keep going!`);
      } else {
        setStatus(`Round ${roundCleared} synced! Preparing Round ${roundCleared + 1}...`);
      }

      const nextSeq = [...sequence, Math.floor(Math.random() * 4)];
      setSequence(nextSeq);
      const nextTimer = setTimeout(() => {
        playSequence(nextSeq);
      }, 750);
      timersRef.current.push(nextTimer);
    } else {
      setUserIndex(nextIdx);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.35rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
        <span className="font-mono-meta" style={{ fontSize: "0.72rem", color: "var(--secondary)" }}>
          ROUND: {sequence.length || 0} / TARGET {TARGET_ROUND}
        </span>
        <button type="button" onClick={startGame} className="mini-mode-btn">
          {phase === "idle" ? <Play size={13} /> : <RotateCcw size={13} />}
          {phase === "idle" ? "Start Sequence" : "Restart"}
        </button>
      </div>

      {/* 2x2 Tactile Synth Pads */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "0.8rem",
          maxWidth: "340px",
          width: "100%",
          margin: "0 auto",
        }}
      >
        {PADS.map((pad) => {
          const lit = activePad === pad.id;
          return (
            <motion.button
              key={pad.id}
              type="button"
              whileTap={phase === "input" ? { scale: 0.96 } : {}}
              onClick={() => handlePadPress(pad.id)}
              style={{
                height: "112px",
                borderRadius: "12px",
                background: lit ? pad.color : "var(--bg-main)",
                border: `1.5px solid ${lit ? pad.color : "var(--glass-border)"}`,
                color: lit ? "#0b0b0a" : "var(--text-primary)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                alignItems: "flex-start",
                padding: "1rem 1.1rem",
                cursor: phase === "input" ? "pointer" : "default",
                boxShadow: lit ? `0 0 28px ${pad.color}55` : "none",
                transition: "background 0.14s ease, border-color 0.14s ease, box-shadow 0.14s ease",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.7rem",
                  color: lit ? "#0b0b0a" : pad.color,
                  fontWeight: 600,
                }}
              >
                {pad.sub}
              </span>
              <span style={{ fontFamily: "var(--font-heading)", fontSize: "1.35rem", fontWeight: 700 }}>
                {pad.label}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Status Footer */}
      <div
        style={{
          padding: "0.85rem 1rem",
          borderRadius: "10px",
          background: "var(--bg-main)",
          border: "1px solid var(--glass-border)",
          fontSize: "0.86rem",
          color: "var(--text-primary)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "0.75rem",
          flexWrap: "wrap",
        }}
      >
        <span>{status}</span>
        {phase === "idle" && (
          <button type="button" onClick={startGame} className="btn-primary" style={{ padding: "0.45rem 1rem", fontSize: "0.8rem" }}>
            <Play size={13} /> Begin
          </button>
        )}
      </div>
    </div>
  );
};

export default CodeMemoryGame;
