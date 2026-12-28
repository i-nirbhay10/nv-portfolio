import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { RotateCcw, Cpu } from "lucide-react";
import { playTone, playWinChord, playLossTone } from "./soundFx";

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const checkWinner = (board) => {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  if (board.every(Boolean)) return { winner: "DRAW", line: [] };
  return null;
};

const minimax = (board, isMax, depth) => {
  const result = checkWinner(board);
  if (result) {
    if (result.winner === "O") return 10 - depth;
    if (result.winner === "X") return depth - 10;
    return 0;
  }

  if (isMax) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        board[i] = "O";
        best = Math.max(best, minimax(board, false, depth + 1));
        board[i] = null;
      }
    }
    return best;
  } else {
    let best = Infinity;
    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        board[i] = "X";
        best = Math.min(best, minimax(board, true, depth + 1));
        board[i] = null;
      }
    }
    return best;
  }
};

const pickBestMove = (board, difficulty) => {
  const empty = board
    .map((v, i) => (v === null ? i : null))
    .filter((v) => v !== null);
  if (empty.length === 0) return null;

  // Standard mode plays smart ~68% of the time so visitors have a fair chance to win
  if (difficulty === "standard" && Math.random() < 0.32) {
    return empty[Math.floor(Math.random() * empty.length)];
  }

  let bestScore = -Infinity;
  let bestMove = empty[0];
  for (const idx of empty) {
    board[idx] = "O";
    const score = minimax(board, false, 0);
    board[idx] = null;
    if (score > bestScore) {
      bestScore = score;
      bestMove = idx;
    }
  }
  return bestMove;
};

const TicTacToeGame = ({ onResult, soundEnabled }) => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [difficulty, setDifficulty] = useState("standard");
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [statusNote, setStatusNote] = useState("Your turn — place X to open.");
  const [result, setResult] = useState(null);

  const resetBoard = useCallback((nextDiff) => {
    setBoard(Array(9).fill(null));
    setResult(null);
    setIsAiThinking(false);
    setStatusNote(
      (nextDiff || difficulty) === "unbeatable"
        ? "Minimax locked in. Try forcing a draw."
        : "Your turn — place X to open."
    );
  }, [difficulty]);

  const handleCellClick = (index) => {
    if (board[index] || result || isAiThinking) return;

    const next = [...board];
    next[index] = "X";
    setBoard(next);
    if (soundEnabled) playTone(520, 0.06, "triangle", 0.05);

    const check = checkWinner(next);
    if (check) {
      setResult(check);
      if (check.winner === "X") {
        setStatusNote("Clean win — you outplayed Nirbhay AI.");
        if (soundEnabled) playWinChord();
        onResult({
          outcome: "win",
          points: difficulty === "unbeatable" ? 150 : 90,
          game: "Tic-Tac-Toe",
        });
      } else {
        setStatusNote("Stalemate — solid defense.");
        if (soundEnabled) playTone(380, 0.12, "sine", 0.05);
        onResult({
          outcome: "draw",
          points: difficulty === "unbeatable" ? 45 : 25,
          game: "Tic-Tac-Toe",
        });
      }
      return;
    }

    setIsAiThinking(true);
    setStatusNote("Nirbhay AI is calculating...");
  };

  useEffect(() => {
    if (!isAiThinking || result) return;

    const timer = setTimeout(() => {
      const next = [...board];
      const aiMove = pickBestMove(next, difficulty);
      if (aiMove !== null) {
        next[aiMove] = "O";
        setBoard(next);
        if (soundEnabled) playTone(330, 0.06, "sine", 0.05);
      }

      const check = checkWinner(next);
      setIsAiThinking(false);

      if (check) {
        setResult(check);
        if (check.winner === "O") {
          setStatusNote("Nirbhay AI takes the round. Rematch?");
          if (soundEnabled) playLossTone();
          onResult({ outcome: "loss", points: 0, game: "Tic-Tac-Toe" });
        } else {
          setStatusNote("Stalemate — evenly matched.");
          if (soundEnabled) playTone(380, 0.12, "sine", 0.05);
          onResult({
            outcome: "draw",
            points: difficulty === "unbeatable" ? 45 : 25,
            game: "Tic-Tac-Toe",
          });
        }
      } else {
        setStatusNote("Countered. Your move.");
      }
    }, 360);

    return () => clearTimeout(timer);
  }, [isAiThinking, board, difficulty, result, onResult, soundEnabled]);

  const winningCells = result?.line || [];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {/* Mode & Controls */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
        <div style={{ display: "inline-flex", gap: "0.45rem" }}>
          {["standard", "unbeatable"].map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => {
                setDifficulty(mode);
                resetBoard(mode);
              }}
              className={`mini-mode-btn ${difficulty === mode ? "mini-mode-active" : ""}`}
            >
              {mode === "standard" ? "Standard AI" : "Minimax (Hard)"}
            </button>
          ))}
        </div>

        <button type="button" onClick={() => resetBoard()} className="mini-mode-btn">
          <RotateCcw size={13} /> Reset
        </button>
      </div>

      {/* 3x3 Architectural Board */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "0.65rem",
          maxWidth: "320px",
          width: "100%",
          margin: "0 auto",
        }}
      >
        {board.map((cell, idx) => {
          const isWinCell = winningCells.includes(idx);
          return (
            <motion.button
              key={idx}
              type="button"
              whileHover={!cell && !result ? { scale: 1.03, borderColor: "rgba(255, 77, 45, 0.55)" } : {}}
              whileTap={!cell && !result ? { scale: 0.96 } : {}}
              onClick={() => handleCellClick(idx)}
              aria-label={`Square ${idx + 1}`}
              style={{
                aspectRatio: "1 / 1",
                borderRadius: "10px",
                background: isWinCell ? "rgba(255, 77, 45, 0.14)" : "var(--bg-main)",
                border: isWinCell
                  ? "1px solid var(--primary)"
                  : "1px solid var(--glass-border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: !cell && !result ? "pointer" : "default",
                position: "relative",
              }}
            >
              {cell === "X" && (
                <motion.svg
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 20 }}
                  width="36"
                  height="36"
                  viewBox="0 0 36 36"
                >
                  <line x1="7" y1="7" x2="29" y2="29" stroke="#ff4d2d" strokeWidth="3.2" strokeLinecap="round" />
                  <line x1="29" y1="7" x2="7" y2="29" stroke="#ff4d2d" strokeWidth="3.2" strokeLinecap="round" />
                </motion.svg>
              )}
              {cell === "O" && (
                <motion.svg
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 20 }}
                  width="36"
                  height="36"
                  viewBox="0 0 36 36"
                >
                  <circle cx="18" cy="18" r="11" fill="none" stroke="#e6b87a" strokeWidth="3.2" />
                </motion.svg>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Live Commentary Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "0.75rem",
          padding: "0.85rem 1rem",
          borderRadius: "10px",
          background: "var(--bg-main)",
          border: "1px solid var(--glass-border)",
          flexWrap: "wrap",
        }}
      >
        <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontSize: "0.86rem", color: "var(--text-primary)" }}>
          <Cpu size={15} style={{ color: "var(--primary)", flexShrink: 0 }} />
          <span>{statusNote}</span>
        </span>
        <span className="font-mono-meta" style={{ fontSize: "0.68rem" }}>
          YOU: <strong style={{ color: "var(--primary)" }}>X</strong> • AI:{" "}
          <strong style={{ color: "var(--secondary)" }}>O</strong>
        </span>
      </div>
    </div>
  );
};

export default TicTacToeGame;
