import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STATUS_WORDS = ["ARCHITECT", "ENGINEER", "BUILD", "SHIP"];

/**
 * Editorial Awwwards-style opening reveal:
 * Masked kinetic wordmark + precision 00 -> 100 counter + sweeping architectural shutter.
 */
const IntroReveal = ({ onComplete }) => {
  const [visible, setVisible] = useState(() => {
    if (typeof window !== "undefined" && window.matchMedia) {
      return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return true;
  });
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!visible) {
      if (onComplete) onComplete();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let rafId;
    const duration = 2150;
    let startTime = null;
    let exitTimer = null;
    let finishTimer = null;

    const animateCounter = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Smooth easeInOutQuart
      const eased = t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(animateCounter);
      } else {
        exitTimer = setTimeout(() => {
          setExiting(true);
          document.body.style.overflow = previousOverflow;
          if (onComplete) onComplete();
        }, 160);

        finishTimer = setTimeout(() => {
          setVisible(false);
        }, 950);
      }
    };

    rafId = requestAnimationFrame(animateCounter);

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        cancelAnimationFrame(rafId);
        clearTimeout(exitTimer);
        clearTimeout(finishTimer);
        document.body.style.overflow = previousOverflow;
        setVisible(false);
        if (onComplete) onComplete();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(exitTimer);
      clearTimeout(finishTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [visible, onComplete]);

  const handleSkip = () => {
    document.body.style.overflow = "";
    setExiting(true);
    if (onComplete) onComplete();
    setTimeout(() => setVisible(false), 600);
  };

  const wordIndex = Math.min(
    STATUS_WORDS.length - 1,
    Math.floor((progress / 100) * STATUS_WORDS.length)
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="intro-overlay no-print"
          initial={{ y: 0 }}
          animate={exiting ? { y: "-105%" } : { y: 0 }}
          exit={{ y: "-105%" }}
          transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10050,
            background: "#0b0b0a",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "2rem clamp(1.5rem, 4vw, 3.5rem)",
            overflow: "hidden",
            borderBottom: "2px solid var(--primary)",
          }}
        >
          {/* Subtle Hairline Grid Backdrop */}
          <div
            aria-hidden="true"
            className="hero-grid-bg"
            style={{ position: "absolute", inset: 0, opacity: 0.65, pointerEvents: "none" }}
          />

          {/* Top Editorial Metadata Bar */}
          <motion.div
            animate={exiting ? { opacity: 0, y: -12 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            style={{
              position: "relative",
              zIndex: 2,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid rgba(244, 241, 234, 0.08)",
              paddingBottom: "1rem",
            }}
          >
            <span className="font-mono-meta" style={{ color: "var(--text-primary)", fontSize: "0.72rem" }}>
              NV // PORTFOLIO
            </span>
            <button
              type="button"
              onClick={handleSkip}
              className="font-mono-meta"
              style={{
                background: "transparent",
                border: "none",
                color: "var(--text-muted)",
                cursor: "pointer",
                fontSize: "0.72rem",
                padding: "0.25rem 0.5rem",
              }}
            >
              SKIP [ESC]
            </button>
          </motion.div>

          {/* Center Kinetic Masked Wordmark */}
          <motion.div
            animate={exiting ? { opacity: 0, y: -28, scale: 0.98 } : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "relative",
              zIndex: 2,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: "0.9rem",
            }}
          >
            <div style={{ overflow: "hidden", paddingBottom: "0.15em" }}>
              <motion.div
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "center",
                  flexWrap: "wrap",
                  gap: "0.35em",
                  fontSize: "clamp(2.8rem, 8.5vw, 6.2rem)",
                  lineHeight: 0.98,
                  letterSpacing: "-0.04em",
                }}
              >
                <span style={{ fontFamily: "var(--font-heading)", fontWeight: 700, color: "var(--text-primary)" }}>
                  NIRBHAY
                </span>
                <span className="font-serif-italic" style={{ color: "var(--primary)", fontSize: "1.08em" }}>
                  Verma.
                </span>
              </motion.div>
            </div>

            <div style={{ overflow: "hidden", height: "1.6rem" }}>
              <motion.div
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.65rem",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.78rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "var(--text-secondary)",
                }}
              >
                <span>SOFTWARE ENGINEER</span>
                <span style={{ color: "var(--primary)" }}>/</span>
                <span style={{ color: "var(--secondary)", minWidth: "92px", textAlign: "left" }}>
                  {STATUS_WORDS[wordIndex]}
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* Bottom Precision Counter & Sweeping Hairline Bar */}
          <motion.div
            animate={exiting ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.32 }}
            style={{ position: "relative", zIndex: 2 }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                marginBottom: "0.9rem",
              }}
            >
              <span className="font-mono-meta" style={{ fontSize: "0.72rem" }}>
                INITIALIZING EXPERIENCE
              </span>
              <div
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(2.2rem, 5vw, 3.6rem)",
                  fontWeight: 600,
                  lineHeight: 0.9,
                  letterSpacing: "-0.04em",
                  color: "var(--text-primary)",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {String(progress).padStart(2, "0")}
                <span style={{ color: "var(--primary)", fontSize: "0.5em", verticalAlign: "top", marginLeft: "0.1em" }}>
                  %
                </span>
              </div>
            </div>

            {/* Precision Hairline Progress Track */}
            <div
              style={{
                width: "100%",
                height: "2px",
                background: "rgba(244, 241, 234, 0.1)",
                overflow: "hidden",
                borderRadius: "2px",
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  height: "100%",
                  background: "linear-gradient(90deg, var(--secondary), var(--primary))",
                  transition: "width 0.06s linear",
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroReveal;
