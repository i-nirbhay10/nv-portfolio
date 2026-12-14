import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const AnimatedCounter = ({ target, suffix = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let startTime = null;
    const duration = 1100;

    let frameId;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix && <span style={{ color: "var(--primary)" }}>{suffix}</span>}
    </span>
  );
};

const Stats = () => {
  const stats = [
    { idx: "01", label: "Years Experience", value: 3, suffix: "+" },
    { idx: "02", label: "Published Apps", value: 5, suffix: "+" },
    { idx: "03", label: "Projects Delivered", value: 15, suffix: "+" },
    { idx: "04", label: "App Stores Shipped", value: 2, suffix: "" },
  ];

  return (
    <div style={{ borderBottom: "1px solid var(--glass-border)", background: "var(--bg-secondary)" }}>
      <div className="container">
        <div className="stats-hairline-grid">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="stat-cell"
            >
              <span className="font-mono-meta" style={{ fontSize: "0.7rem", marginBottom: "0.65rem", display: "block" }}>
                {stat.idx} {"//"} {stat.label}
              </span>
              <div
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(2.4rem, 4vw, 3.4rem)",
                  fontWeight: 600,
                  lineHeight: 1,
                  letterSpacing: "-0.04em",
                  color: "var(--text-primary)",
                }}
              >
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .stats-hairline-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
        }
        .stat-cell {
          padding: 2.25rem 1.75rem;
          border-right: 1px solid var(--glass-border);
          transition: background-color 0.25s ease;
        }
        .stat-cell:first-child {
          padding-left: 0;
        }
        .stat-cell:last-child {
          border-right: none;
        }
        .stat-cell:hover {
          background: rgba(244, 241, 234, 0.02);
        }
        @media (max-width: 900px) {
          .stats-hairline-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .stat-cell {
            padding: 1.75rem 1.25rem;
            border-bottom: 1px solid var(--glass-border);
          }
          .stat-cell:nth-child(2n) {
            border-right: none;
          }
          .stat-cell:nth-child(odd) {
            padding-left: 0;
          }
          .stat-cell:nth-last-child(-n+2) {
            border-bottom: none;
          }
        }
      `}</style>
    </div>
  );
};

export default Stats;
