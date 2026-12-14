import React from "react";
import { motion } from "framer-motion";
import { Code2, Layout, Server, Database, Cloud, BrainCircuit, Wrench } from "lucide-react";
import SpotlightCard from "./SpotlightCard";

const Skill = () => {
  const categories = [
    {
      idx: "01",
      title: "Languages",
      subtitle: "Core typed & query languages",
      icon: <Code2 size={18} />,
      skills: ["JavaScript (ES6+)", "TypeScript", "Java", "Kotlin", "SQL"],
    },
    {
      idx: "02",
      title: "Frontend, Mobile & Desktop",
      subtitle: "Web, cross-platform mobile & desktop shells",
      icon: <Layout size={18} />,
      skills: ["React.js", "Next.js", "React Native", "Electron", "Capacitor", "Redux Toolkit", "Tailwind CSS"],
    },
    {
      idx: "03",
      title: "Backend & APIs",
      subtitle: "Real-time & authenticated services",
      icon: <Server size={18} />,
      skills: ["Node.js", "Express.js", "REST APIs", "Socket.IO", "Prisma ORM", "JWT & Cookies", "OAuth & RBAC"],
    },
    {
      idx: "04",
      title: "Databases",
      subtitle: "Relational & document persistence",
      icon: <Database size={18} />,
      skills: ["PostgreSQL", "MySQL", "MongoDB", "Firestore", "Supabase"],
    },
    {
      idx: "05",
      title: "Cloud, Payments & APIs",
      subtitle: "Billing, proxies, messaging & maps",
      icon: <Cloud size={18} />,
      skills: ["Razorpay", "PhonePe & SabPaisa", "Firebase (Auth & FCM)", "Google Maps", "ScrapingBee & ScraperAPI"],
    },
    {
      idx: "06",
      title: "AI / ML",
      subtitle: "Applied LLM & NLP workflows",
      icon: <BrainCircuit size={18} />,
      skills: ["LLM Integration", "Conversational AI", "Natural Language Processing (NLP)", "Prompt Engineering", "AI Recommendations"],
    },
    {
      idx: "07",
      title: "Tools, Release & Engineering Practices",
      subtitle: "Packaging, CI/CD & production reliability",
      icon: <Wrench size={18} />,
      skills: [
        "Git & GitHub",
        "CI/CD",
        "Android Studio & Xcode",
        "Google Play & App Store",
        "Root-Cause Debugging",
        "Fallback Architecture",
        "State Synchronization",
        "Desktop Packaging",
      ],
      wide: true,
    },
  ];

  return (
    <div className="container">
      <div className="section-header">
        <div>
          <span className="section-index">04 / STACK</span>
          <h2 className="section-title">
            Technical{" "}
            <span className="font-serif-italic" style={{ color: "var(--primary)" }}>
              arsenal.
            </span>
          </h2>
        </div>
        <p className="section-lead">
          Seven engineering domains spanning languages, interfaces, APIs, relational &amp; document databases, cloud services, and applied AI.
        </p>
      </div>

      <div className="skills-bento-grid">
        {categories.map((cat, idx) => (
          <SpotlightCard
            key={cat.idx}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.05 }}
            tiltIntensity={3}
            spotlightColor="rgba(255, 77, 45, 0.075)"
            className={cat.wide ? "bento-wide" : ""}
            style={{ padding: "1.75rem" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
              <span className="font-mono-meta" style={{ color: "var(--primary)", fontSize: "0.72rem" }}>
                {cat.idx}
              </span>
              <span style={{ color: "var(--text-secondary)" }}>{cat.icon}</span>
            </div>

            <h3 style={{ fontSize: "1.18rem", marginBottom: "0.25rem" }}>{cat.title}</h3>
            <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginBottom: "1.25rem" }}>
              {cat.subtitle}
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "auto" }}>
              {cat.skills.map((skill, i) => (
                <motion.span
                  key={i}
                  whileHover={{
                    borderColor: "rgba(255, 77, 45, 0.55)",
                    color: "#f4f1ea",
                    backgroundColor: "rgba(255, 77, 45, 0.08)",
                  }}
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.75rem",
                    padding: "0.35rem 0.72rem",
                    background: "rgba(244, 241, 234, 0.03)",
                    border: "1px solid var(--glass-border)",
                    borderRadius: "6px",
                    color: "var(--text-secondary)",
                    cursor: "default",
                    transition: "all 0.2s ease",
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </SpotlightCard>
        ))}
      </div>

      <style>{`
        .skills-bento-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.25rem;
        }
        .bento-wide {
          grid-column: span 3;
        }
        @media (max-width: 992px) {
          .skills-bento-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .bento-wide {
            grid-column: span 2;
          }
        }
        @media (max-width: 640px) {
          .skills-bento-grid {
            grid-template-columns: 1fr;
          }
          .bento-wide {
            grid-column: span 1;
          }
        }
      `}</style>
    </div>
  );
};

export default Skill;
