import React from "react";

const items = [
  "TypeScript",
  "Java & Kotlin",
  "PostgreSQL & Prisma",
  "Node.js & Express 5",
  "Next.js & React",
  "Android & iOS",
  "Electron & Capacitor",
  "Socket.IO",
  "LLM Integration",
  "Redux Toolkit",
  "MongoDB & Supabase",
  "Razorpay & PhonePe",
  "Firebase & CI/CD",
  "Proxy & Extraction",
];

const TechMarquee = () => {
  return (
    <div className="ticker-band no-print" aria-label="Core Technologies">
      <div className="ticker-track">
        {[...items, ...items].map((label, idx) => (
          <span key={idx} className="ticker-item">
            <span className={idx % 2 === 1 ? "font-serif-italic ticker-serif" : "ticker-sans"}>
              {label}
            </span>
            <span className="ticker-sep" aria-hidden="true">/</span>
          </span>
        ))}
      </div>

      <style>{`
        .ticker-band {
          width: 100%;
          overflow: hidden;
          padding: 1.35rem 0;
          border-bottom: 1px solid var(--glass-border);
          background: var(--bg-main);
          user-select: none;
          mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
        }

        .ticker-track {
          display: flex;
          align-items: center;
          width: max-content;
          animation: tickerScroll 40s linear infinite;
          will-change: transform;
        }

        .ticker-band:hover .ticker-track {
          animation-play-state: paused;
        }

        .ticker-item {
          display: inline-flex;
          align-items: center;
          white-space: nowrap;
        }

        .ticker-sans {
          font-family: var(--font-heading);
          font-size: 1.15rem;
          font-weight: 500;
          letter-spacing: -0.02em;
          color: var(--text-primary);
          transition: color 0.25s ease;
        }

        .ticker-serif {
          font-size: 1.42rem;
          color: var(--text-secondary);
          transition: color 0.25s ease;
        }

        .ticker-item:hover .ticker-sans,
        .ticker-item:hover .ticker-serif {
          color: var(--primary);
        }

        .ticker-sep {
          margin: 0 1.4rem;
          color: var(--primary);
          font-family: var(--font-mono);
          font-size: 0.85rem;
          opacity: 0.7;
        }

        @keyframes tickerScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @media (prefers-reduced-motion: reduce) {
          .ticker-track { animation: none; }
        }
      `}</style>
    </div>
  );
};

export default TechMarquee;
