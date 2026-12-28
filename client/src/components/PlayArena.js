import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Grid3X3,
  Zap,
  Brain,
  Trophy,
  Volume2,
  VolumeX,
  Flame,
  User,
  RotateCcw,
  Play,
  X,
  HelpCircle,
  Gamepad2,
} from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import TicTacToeGame from "./games/TicTacToeGame";
import ReflexDuelGame from "./games/ReflexDuelGame";
import CodeMemoryGame from "./games/CodeMemoryGame";

const STORAGE_KEY_BOARD = "nv_portfolio_arena_leaderboard_v1";
const STORAGE_KEY_PLAYER = "nv_portfolio_arena_player_v1";

const SEED_LEADERBOARD = [
  { id: "seed-1", name: "Nirbhay (AI)", game: "All Modes", score: 520, isBot: true },
  { id: "seed-2", name: "Aarav_Dev", game: "Code Memory", score: 340 },
  { id: "seed-3", name: "Meera.K", game: "Reflex Duel", score: 265 },
  { id: "seed-4", name: "Rohan_Ops", game: "Tic-Tac-Toe", score: 190 },
  { id: "seed-5", name: "Guest_04", game: "Reflex Duel", score: 115 },
];

const GAMES = [
  {
    id: "tictactoe",
    idx: "01",
    label: "Tic-Tac-Toe",
    subtitle: "Standard & Minimax Hard AI",
    reward: "+90–150 PTS",
    summary: "Outsmart Nirbhay AI on a classic 3×3 grid. Switch to Minimax Hard for an unbeatable challenge.",
    instructions:
      "Click any empty square to place X. Connect 3 in a row to win—or switch to Minimax (Hard) and try forcing a draw.",
    icon: <Grid3X3 size={18} />,
  },
  {
    id: "reflex",
    idx: "02",
    label: "Reflex Duel",
    subtitle: "Millisecond speed showdown",
    reward: "+70+ PTS",
    summary: "Head-to-head reaction speed test against Nirbhay AI's live millisecond timer.",
    instructions:
      "Click the strike pad to start, wait until it flashes Signal Vermilion, then click as fast as possible without false-starting.",
    icon: <Zap size={18} />,
  },
  {
    id: "memory",
    idx: "03",
    label: "Code Memory",
    subtitle: "Synth sequence recall",
    reward: "+180 PTS",
    summary: "Watch the 4-pad synth sequence and repeat it back to beat Nirbhay AI's Round 5 benchmark.",
    instructions:
      "Press Start Sequence, watch the API / DB / UI / AI pads light up in order, and tap them back identically. Clear Round 5 to win!",
    icon: <Brain size={18} />,
  },
];

const loadLeaderboard = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_BOARD);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    // fallback to seed
  }
  return SEED_LEADERBOARD;
};

const PlayArena = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeGame, setActiveGame] = useState("tictactoe");
  const [gameResetKey, setGameResetKey] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [playerName, setPlayerName] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY_PLAYER) || "Visitor";
    } catch (e) {
      return "Visitor";
    }
  });
  const [sessionScore, setSessionScore] = useState(0);
  const [record, setRecord] = useState({ wins: 0, draws: 0, losses: 0 });
  const [streak, setStreak] = useState(0);
  const [lastPointsDelta, setLastPointsDelta] = useState(null);
  const [leaderboard, setLeaderboard] = useState(loadLeaderboard);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PLAYER, playerName);
    } catch (e) {
      // ignore storage errors
    }
  }, [playerName]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_BOARD, JSON.stringify(leaderboard));
    } catch (e) {
      // ignore storage errors
    }
  }, [leaderboard]);

  // Lock background scroll & enable ESC close while the game modal is open
  useEffect(() => {
    if (!isModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  const updateLeaderboardWithScore = useCallback((nextTotal, gameLabel, cleanName) => {
    if (nextTotal <= 0) return;
    setLeaderboard((prev) => {
      const others = prev.filter((entry) => entry.id !== "current-player");
      const updated = [
        ...others,
        {
          id: "current-player",
          name: cleanName || "Visitor",
          game: gameLabel,
          score: nextTotal,
          isPlayer: true,
        },
      ];
      return updated.sort((a, b) => b.score - a.score).slice(0, 7);
    });
  }, []);

  const handleGameResult = useCallback(
    ({ outcome, points, game }) => {
      let nextStreak = 0;
      setStreak((prevStreak) => {
        nextStreak = outcome === "win" ? prevStreak + 1 : 0;
        return nextStreak;
      });

      setRecord((prev) => ({
        wins: prev.wins + (outcome === "win" ? 1 : 0),
        draws: prev.draws + (outcome === "draw" ? 1 : 0),
        losses: prev.losses + (outcome === "loss" ? 1 : 0),
      }));

      const streakBonus = outcome === "win" && nextStreak >= 2 ? 20 : 0;
      const earned = points + streakBonus;

      if (earned > 0) {
        setLastPointsDelta(earned);
        setTimeout(() => setLastPointsDelta(null), 1800);
        setSessionScore((prev) => {
          const total = prev + earned;
          updateLeaderboardWithScore(total, game, playerName.trim() || "Visitor");
          return total;
        });
      }
    },
    [playerName, updateLeaderboardWithScore]
  );

  const handleNameChange = (e) => {
    const val = e.target.value.slice(0, 18);
    setPlayerName(val);
    if (sessionScore > 0) {
      setLeaderboard((prev) =>
        prev.map((entry) =>
          entry.id === "current-player" ? { ...entry, name: val.trim() || "Visitor" } : entry
        )
      );
    }
  };

  const handleResetSession = () => {
    setSessionScore(0);
    setRecord({ wins: 0, draws: 0, losses: 0 });
    setStreak(0);
    setLeaderboard(SEED_LEADERBOARD);
    try {
      localStorage.removeItem(STORAGE_KEY_BOARD);
    } catch (e) {
      // ignore
    }
  };

  const launchGame = (gameId) => {
    setActiveGame(gameId);
    setGameResetKey((k) => k + 1);
    setIsModalOpen(true);
  };

  const handleRestartCurrentGame = () => {
    setGameResetKey((k) => k + 1);
  };

  const activeMeta = GAMES.find((g) => g.id === activeGame);

  return (
    <div className="container">
      <div className="section-header">
        <div>
          <span className="section-index">06 / LET&apos;S PLAY</span>
          <h2 className="section-title">
            Challenge{" "}
            <span className="font-serif-italic" style={{ color: "var(--primary)" }}>
              Nirbhay AI.
            </span>
          </h2>
        </div>
        <p className="section-lead">
          Choose a mini-game to open the distraction-free Game Modal, compete against my computer opponent, and climb the live leaderboard.
        </p>
      </div>

      {/* Top HUD Strip: Player Handle + Live Stats + Sound */}
      <div className="arena-hud-bar">
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
          <div className="player-name-box">
            <User size={14} style={{ color: "var(--primary)", flexShrink: 0 }} />
            <input
              type="text"
              value={playerName}
              onChange={handleNameChange}
              aria-label="Your player name"
              placeholder="Your handle"
              className="player-name-input"
            />
          </div>

          <div className="hud-pill">
            <span className="font-mono-meta" style={{ fontSize: "0.68rem" }}>SCORE</span>
            <strong style={{ fontFamily: "var(--font-heading)", fontSize: "1.05rem", color: "var(--text-primary)" }}>
              {sessionScore}
            </strong>
            <AnimatePresence>
              {lastPointsDelta && (
                <motion.span
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--status-green)" }}
                >
                  +{lastPointsDelta}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <div className="hud-pill">
            <span className="font-mono-meta" style={{ fontSize: "0.68rem" }}>W / D / L</span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "var(--text-primary)" }}>
              <span style={{ color: "var(--status-green)" }}>{record.wins}</span> / {record.draws} /{" "}
              <span style={{ color: "var(--primary)" }}>{record.losses}</span>
            </span>
          </div>

          {streak > 0 && (
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="hud-pill"
              style={{ borderColor: "rgba(255, 77, 45, 0.45)", background: "rgba(255, 77, 45, 0.08)" }}
            >
              <Flame size={13} style={{ color: "var(--primary)" }} />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: "var(--primary)" }}>
                {streak} STREAK
              </span>
            </motion.div>
          )}
        </div>

        <button
          type="button"
          onClick={() => setSoundEnabled((s) => !s)}
          className="mini-mode-btn"
          aria-label={soundEnabled ? "Mute arcade audio" : "Enable arcade audio"}
        >
          {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
          <span>{soundEnabled ? "Sound On" : "Muted"}</span>
        </button>
      </div>

      {/* Main Arena Split: Game Lobby Cards + Matched-Height Leaderboard */}
      <div className="arena-main-grid">
        {/* Left: Always-Balanced Game Lobby */}
        <SpotlightCard
          enableTilt={false}
          spotlightColor="rgba(255, 77, 45, 0.07)"
          style={{ padding: "1.85rem" }}
          className="arena-stage-card"
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "1.35rem", height: "100%" }}>
            {/* Lobby Header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "0.75rem",
                paddingBottom: "0.95rem",
                borderBottom: "1px solid var(--glass-border)",
              }}
            >
              <div style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem" }}>
                <Gamepad2 size={18} style={{ color: "var(--primary)" }} />
                <h3 style={{ fontSize: "1.24rem", margin: 0 }}>Game Lobby</h3>
              </div>
              <span className="font-mono-meta" style={{ fontSize: "0.7rem", color: "var(--secondary)" }}>
                3 MINI-GAMES • VS COMPUTER
              </span>
            </div>

            {/* Quick 3-Step Guide */}
            <div className="lobby-guide-strip">
              <span>
                <strong style={{ color: "var(--primary)" }}>1.</strong> Pick any mini-game
              </span>
              <span>
                <strong style={{ color: "var(--primary)" }}>2.</strong> Play inside the focused modal
              </span>
              <span>
                <strong style={{ color: "var(--primary)" }}>3.</strong> Climb the leaderboard
              </span>
            </div>

            {/* Available Mini-Games Cards */}
            <div className="lobby-games-grid">
              {GAMES.map((game) => (
                <motion.div
                  key={game.id}
                  whileHover={{ y: -4, borderColor: "rgba(255, 77, 45, 0.5)" }}
                  transition={{ duration: 0.2 }}
                  className="lobby-game-card"
                  onClick={() => launchGame(game.id)}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.85rem" }}>
                    <div className="lobby-game-icon">{game.icon}</div>
                    <span
                      className="font-mono-meta"
                      style={{
                        fontSize: "0.65rem",
                        color: "var(--secondary)",
                        padding: "0.2rem 0.5rem",
                        borderRadius: "4px",
                        background: "rgba(230, 184, 122, 0.1)",
                        border: "1px solid rgba(230, 184, 122, 0.22)",
                      }}
                    >
                      {game.reward}
                    </span>
                  </div>

                  <span className="font-mono-meta" style={{ fontSize: "0.66rem", color: "var(--primary)" }}>
                    GAME {game.idx}
                  </span>
                  <h4 style={{ fontSize: "1.1rem", margin: "0.2rem 0 0.45rem" }}>{game.label}</h4>
                  <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", lineHeight: 1.55, margin: "0 0 1.15rem", flexGrow: 1 }}>
                    {game.summary}
                  </p>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      launchGame(game.id);
                    }}
                    className="btn-primary"
                    style={{ width: "100%", justifyContent: "center", padding: "0.6rem 1rem", fontSize: "0.84rem" }}
                  >
                    <Play size={14} fill="currentColor" /> Play Now
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </SpotlightCard>

        {/* Right: Persistent Leaderboard */}
        <div className="glass-card arena-leaderboard-card">
          <div style={{ display: "flex", flexDirection: "column", minHeight: 0, flex: 1 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingBottom: "0.85rem",
                marginBottom: "0.85rem",
                borderBottom: "1px solid var(--glass-border)",
                flexShrink: 0,
              }}
            >
              <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                <Trophy size={16} style={{ color: "var(--primary)" }} />
                <span className="font-mono-meta" style={{ color: "var(--text-primary)", fontSize: "0.76rem" }}>
                  LEADERBOARD
                </span>
              </div>
              <button
                type="button"
                onClick={handleResetSession}
                title="Reset local leaderboard"
                className="font-mono-meta"
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--text-muted)",
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.3rem",
                  fontSize: "0.68rem",
                }}
              >
                <RotateCcw size={11} /> RESET
              </button>
            </div>

            <div className="leaderboard-list">
              {leaderboard.map((entry, idx) => {
                const isTop = idx === 0;
                return (
                  <motion.div
                    layout
                    key={entry.id}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "26px 1fr auto",
                      alignItems: "center",
                      gap: "0.65rem",
                      padding: "0.6rem 0.85rem",
                      borderRadius: "9px",
                      background: entry.isPlayer ? "rgba(255, 77, 45, 0.1)" : "var(--bg-main)",
                      border: entry.isPlayer
                        ? "1px solid rgba(255, 77, 45, 0.45)"
                        : "1px solid var(--glass-border)",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.74rem",
                        fontWeight: 600,
                        color: isTop
                          ? "var(--primary)"
                          : idx === 1
                            ? "var(--secondary)"
                            : "var(--text-muted)",
                      }}
                    >
                      0{idx + 1}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.45rem",
                          fontSize: "0.88rem",
                          fontWeight: 600,
                          color: "var(--text-primary)",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        <span>{entry.name}</span>
                        {entry.isPlayer && (
                          <span
                            style={{
                              fontFamily: "var(--font-mono)",
                              fontSize: "0.58rem",
                              padding: "0.1rem 0.35rem",
                              borderRadius: "4px",
                              background: "var(--primary)",
                              color: "#0b0b0a",
                            }}
                          >
                            YOU
                          </span>
                        )}
                      </div>
                      <span className="font-mono-meta" style={{ fontSize: "0.62rem" }}>
                        {entry.game}
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.84rem",
                        fontWeight: 600,
                        color: entry.isPlayer ? "var(--primary)" : "var(--text-primary)",
                      }}
                    >
                      {entry.score}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <p
            className="font-mono-meta"
            style={{
              fontSize: "0.66rem",
              lineHeight: 1.5,
              paddingTop: "0.75rem",
              borderTop: "1px solid var(--glass-border)",
              margin: 0,
              flexShrink: 0,
            }}
          >
            SCORES AUTO-SYNC LOCALLY. WIN 2+ IN A ROW FOR +20 STREAK BONUS.
          </p>
        </div>
      </div>

      {/* Focused Interactive Game Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div
            className="no-print game-modal-root"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeMeta?.label || "Arcade"} Game Modal`}
          >
            {/* Blurred Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setIsModalOpen(false)}
              className="game-modal-backdrop"
            />

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="game-modal-dialog"
            >
              {/* Modal Top Bar: Title + Live Score + Controls */}
              <div className="game-modal-header">
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
                  <span className="font-mono-meta" style={{ color: "var(--primary)", fontSize: "0.74rem" }}>
                    ARCADE {"//"} {activeMeta?.label}
                  </span>
                  <span className="modal-score-chip">
                    SCORE: <strong>{sessionScore}</strong>
                    {lastPointsDelta ? (
                      <span style={{ color: "var(--status-green)", marginLeft: "0.35rem" }}>+{lastPointsDelta}</span>
                    ) : null}
                  </span>
                  {streak > 0 && (
                    <span className="modal-streak-chip">
                      <Flame size={12} /> {streak}
                    </span>
                  )}
                </div>

                <div style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
                  <button
                    type="button"
                    onClick={() => setSoundEnabled((s) => !s)}
                    className="mini-mode-btn"
                    title={soundEnabled ? "Mute audio" : "Enable audio"}
                  >
                    {soundEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
                  </button>
                  <button
                    type="button"
                    onClick={handleRestartCurrentGame}
                    className="mini-mode-btn"
                  >
                    <RotateCcw size={13} /> Restart
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="mini-mode-btn"
                    style={{ borderColor: "rgba(255, 77, 45, 0.4)", color: "var(--primary)" }}
                    aria-label="Close game modal"
                  >
                    ESC <X size={14} />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="game-modal-body">
                {/* Quick Game Switcher Tabs inside Modal */}
                <div className="arena-tabs">
                  {GAMES.map((game) => {
                    const active = activeGame === game.id;
                    return (
                      <button
                        key={game.id}
                        type="button"
                        onClick={() => {
                          setActiveGame(game.id);
                          setGameResetKey((k) => k + 1);
                        }}
                        className={`arena-tab-btn ${active ? "arena-tab-active" : ""}`}
                      >
                        {active && (
                          <motion.span
                            layoutId="modal-active-tab"
                            transition={{ type: "spring", stiffness: 320, damping: 28 }}
                            className="arena-tab-bg"
                          />
                        )}
                        <span style={{ position: "relative", zIndex: 1, display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
                          <span style={{ color: active ? "var(--primary)" : "var(--text-muted)" }}>{game.icon}</span>
                          <span>{game.label}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* How-To-Play Banner */}
                <div className="how-to-play-banner">
                  <HelpCircle size={15} style={{ color: "var(--secondary)", flexShrink: 0, marginTop: "0.1rem" }} />
                  <div>
                    <span className="font-mono-meta" style={{ fontSize: "0.66rem", color: "var(--secondary)", marginRight: "0.45rem" }}>
                      HOW TO PLAY:
                    </span>
                    <span style={{ fontSize: "0.84rem", color: "var(--text-secondary)", lineHeight: 1.55 }}>
                      {activeMeta?.instructions}
                    </span>
                  </div>
                </div>

                {/* Active Mini-Game */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeGame}-${gameResetKey}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    {activeGame === "tictactoe" && (
                      <TicTacToeGame onResult={handleGameResult} soundEnabled={soundEnabled} />
                    )}
                    {activeGame === "reflex" && (
                      <ReflexDuelGame onResult={handleGameResult} soundEnabled={soundEnabled} />
                    )}
                    {activeGame === "memory" && (
                      <CodeMemoryGame onResult={handleGameResult} soundEnabled={soundEnabled} />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        .arena-hud-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.9rem;
          margin-bottom: 1.5rem;
          padding: 1rem 1.25rem;
          background: var(--bg-surface);
          border: 1px solid var(--glass-border);
          border-radius: 12px;
        }
        .player-name-box {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.42rem 0.8rem;
          border-radius: 8px;
          background: var(--bg-main);
          border: 1px solid var(--glass-border);
        }
        .player-name-input {
          background: transparent;
          border: none;
          outline: none;
          color: var(--text-primary);
          font-family: var(--font-mono);
          font-size: 0.78rem;
          width: 112px;
        }
        .hud-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.42rem 0.85rem;
          border-radius: 8px;
          background: var(--bg-main);
          border: 1px solid var(--glass-border);
        }
        .arena-main-grid {
          display: grid;
          grid-template-columns: 1.45fr 0.78fr;
          gap: 1.5rem;
          align-items: stretch;
        }
        .arena-stage-card {
          height: 100%;
        }
        .arena-leaderboard-card {
          padding: 1.65rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1rem;
          height: 100%;
        }
        .leaderboard-list {
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
          max-height: 315px;
          overflow-y: auto;
          padding-right: 0.2rem;
        }
        .lobby-guide-strip {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.75rem;
          padding: 0.72rem 1rem;
          border-radius: 9px;
          background: var(--bg-main);
          border: 1px solid var(--glass-border);
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--text-secondary);
        }
        .lobby-games-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          flex: 1;
        }
        .lobby-game-card {
          display: flex;
          flex-direction: column;
          padding: 1.2rem;
          border-radius: 12px;
          background: var(--bg-main);
          border: 1px solid var(--glass-border);
          cursor: pointer;
          transition: border-color 0.25s ease;
        }
        .lobby-game-icon {
          width: 38px;
          height: 38px;
          border-radius: 9px;
          background: rgba(255, 77, 45, 0.1);
          border: 1px solid rgba(255, 77, 45, 0.25);
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        /* Game Modal Styles */
        .game-modal-root {
          position: fixed;
          inset: 0;
          z-index: 10025;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.25rem;
        }
        .game-modal-backdrop {
          position: absolute;
          inset: 0;
          background: rgba(5, 5, 4, 0.82);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }
        .game-modal-dialog {
          position: relative;
          z-index: 1;
          width: min(680px, 100%);
          max-height: 90vh;
          display: flex;
          flex-direction: column;
          background: #141311;
          border: 1px solid rgba(244, 241, 234, 0.16);
          border-radius: 16px;
          box-shadow: 0 32px 90px rgba(0, 0, 0, 0.85);
          overflow: hidden;
        }
        .game-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.75rem;
          padding: 1.1rem 1.5rem;
          background: #10100e;
          border-bottom: 1px solid var(--glass-border);
        }
        .game-modal-body {
          padding: 1.5rem;
          overflow-y: auto;
        }
        .modal-score-chip {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          padding: 0.25rem 0.6rem;
          border-radius: 6px;
          background: var(--bg-surface);
          border: 1px solid var(--glass-border);
          color: var(--text-secondary);
        }
        .modal-score-chip strong {
          color: var(--text-primary);
        }
        .modal-streak-chip {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          font-family: var(--font-mono);
          font-size: 0.7rem;
          padding: 0.25rem 0.5rem;
          border-radius: 6px;
          background: rgba(255, 77, 45, 0.14);
          border: 1px solid rgba(255, 77, 45, 0.4);
          color: var(--primary);
        }
        .how-to-play-banner {
          display: flex;
          align-items: flex-start;
          gap: 0.65rem;
          padding: 0.8rem 1rem;
          border-radius: 10px;
          background: rgba(230, 184, 122, 0.06);
          border: 1px solid rgba(230, 184, 122, 0.22);
          margin-bottom: 1.35rem;
        }
        .arena-tabs {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.45rem;
          padding: 0.35rem;
          border-radius: 10px;
          background: var(--bg-main);
          border: 1px solid var(--glass-border);
          margin-bottom: 1.15rem;
        }
        .arena-tab-btn {
          position: relative;
          padding: 0.6rem 0.7rem;
          border-radius: 7px;
          border: none;
          background: transparent;
          color: var(--text-secondary);
          font-family: var(--font-heading);
          font-size: 0.85rem;
          font-weight: 500;
          cursor: pointer;
          transition: color 0.2s ease;
        }
        .arena-tab-active {
          color: var(--text-primary);
        }
        .arena-tab-bg {
          position: absolute;
          inset: 0;
          border-radius: 7px;
          background: var(--bg-surface);
          border: 1px solid rgba(244, 241, 234, 0.14);
        }
        .mini-mode-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.42rem 0.8rem;
          border-radius: 7px;
          background: var(--bg-main);
          border: 1px solid var(--glass-border);
          color: var(--text-secondary);
          font-family: var(--font-mono);
          font-size: 0.72rem;
          cursor: pointer;
          transition: var(--transition);
        }
        .mini-mode-btn:hover {
          border-color: rgba(244, 241, 234, 0.28);
          color: var(--text-primary);
        }
        .mini-mode-active {
          background: rgba(255, 77, 45, 0.14);
          border-color: var(--primary);
          color: var(--text-primary);
        }
        @media (max-width: 1100px) {
          .lobby-games-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 960px) {
          .arena-main-grid {
            grid-template-columns: 1fr;
          }
          .arena-stage-card {
            padding: 1.4rem !important;
          }
        }
        @media (max-width: 560px) {
          .arena-tabs {
            grid-template-columns: 1fr;
          }
          .game-modal-header,
          .game-modal-body {
            padding: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default PlayArena;
