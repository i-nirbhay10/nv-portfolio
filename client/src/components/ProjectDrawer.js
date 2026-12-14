import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Github,
  Play,
  Apple,
  ArrowUpRight,
  Layers,
  Cpu,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

const ProjectDrawer = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  const isPlayStore = project?.external && project.external.includes("play.google.com");

  return (
    <AnimatePresence>
      {project && (
        <div
          className="no-print"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} Case Study`}
          style={{ position: "fixed", inset: 0, zIndex: 10020, display: "flex", justifyContent: "flex-end" }}
        >
          {/* Dimmed Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(5, 5, 4, 0.8)",
              backdropFilter: "blur(6px)",
              WebkitBackdropFilter: "blur(6px)",
            }}
          />

          {/* Slide-Over Editorial Case Study Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="project-drawer-panel"
          >
            {/* Sticky Top Bar */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "1.35rem 2rem",
                borderBottom: "1px solid var(--glass-border)",
                position: "sticky",
                top: 0,
                background: "rgba(17, 17, 16, 0.95)",
                backdropFilter: "blur(12px)",
                zIndex: 2,
              }}
            >
              <span className="font-mono-meta" style={{ color: "var(--primary)", fontSize: "0.73rem" }}>
                CASE STUDY {"//"} {project.badge || project.category || "PROJECT"}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  background: "var(--bg-surface)",
                  border: "1px solid var(--glass-border)",
                  color: "var(--text-primary)",
                  padding: "0.42rem 0.72rem",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                }}
              >
                ESC <X size={14} />
              </button>
            </div>

            {/* Body Content */}
            <div className="drawer-content-body">
              {/* Header & Overview */}
              <div>
                <h2 style={{ fontSize: "clamp(1.85rem, 3.5vw, 2.35rem)", lineHeight: 1.08, marginBottom: "0.55rem" }}>
                  {project.name}
                </h2>
                <p className="font-mono-meta" style={{ color: "var(--secondary)", fontSize: "0.75rem", marginBottom: "1.25rem" }}>
                  {project.role} {project.status ? `• ${project.status}` : ""}
                </p>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.98rem", lineHeight: 1.72, margin: 0 }}>
                  {project.overview || project.desc}
                </p>
              </div>

              {/* System Architecture */}
              {project.architecture && (
                <div
                  style={{
                    padding: "1.35rem 1.5rem",
                    background: "var(--bg-surface)",
                    border: "1px solid var(--glass-border)",
                    borderRadius: "12px",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.7rem" }}>
                    <Layers size={15} style={{ color: "var(--primary)" }} />
                    <span className="font-mono-meta" style={{ color: "var(--text-primary)", fontSize: "0.72rem" }}>
                      SYSTEM ARCHITECTURE
                    </span>
                  </div>
                  <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.92rem", lineHeight: 1.66 }}>
                    {project.architecture}
                  </p>
                </div>
              )}

              {/* Major Development Milestones */}
              {project.milestones && project.milestones.length > 0 && (
                <div>
                  <span className="font-mono-meta" style={{ display: "block", marginBottom: "1rem", color: "var(--secondary)" }}>
                    MAJOR DEVELOPMENT MILESTONES
                  </span>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    {project.milestones.map((m, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: "1rem 0",
                          borderTop: "1px solid var(--glass-border)",
                          borderBottom: idx === project.milestones.length - 1 ? "1px solid var(--glass-border)" : "none",
                          display: "grid",
                          gridTemplateColumns: "34px 1fr",
                          gap: "0.75rem",
                          alignItems: "baseline",
                        }}
                      >
                        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--primary)" }}>
                          0{idx + 1}
                        </span>
                        <div>
                          <h4 style={{ fontSize: "0.98rem", marginBottom: "0.3rem", color: "var(--text-primary)" }}>
                            {m.title}
                          </h4>
                          <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.62 }}>
                            {m.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Toughest Technical Challenges */}
              {project.challenges && project.challenges.length > 0 && (
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                    <AlertTriangle size={14} style={{ color: "var(--primary)" }} />
                    <span className="font-mono-meta" style={{ color: "var(--primary)", fontSize: "0.72rem" }}>
                      TOUGHEST TECHNICAL CHALLENGES
                    </span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                    {project.challenges.map((ch, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: "1.15rem 1.3rem",
                          background: "rgba(255, 77, 45, 0.04)",
                          border: "1px solid rgba(255, 77, 45, 0.2)",
                          borderRadius: "10px",
                        }}
                      >
                        <h4 style={{ fontSize: "0.95rem", marginBottom: "0.35rem", color: "var(--text-primary)" }}>
                          {ch.title}
                        </h4>
                        <p style={{ margin: 0, fontSize: "0.89rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                          {ch.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Verified Outcome / Note */}
              {project.outcome && (
                <div
                  style={{
                    padding: "1.15rem 1.35rem",
                    background: "rgba(56, 201, 118, 0.05)",
                    border: "1px solid rgba(56, 201, 118, 0.24)",
                    borderRadius: "10px",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.75rem",
                  }}
                >
                  <CheckCircle2 size={17} style={{ color: "var(--status-green)", flexShrink: 0, marginTop: "0.15rem" }} />
                  <div>
                    <span className="font-mono-meta" style={{ color: "var(--status-green)", fontSize: "0.68rem", display: "block", marginBottom: "0.25rem" }}>
                      VERIFIED OUTCOME
                    </span>
                    <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--text-primary)", lineHeight: 1.58, opacity: 0.92 }}>
                      {project.outcome}
                    </p>
                  </div>
                </div>
              )}

              {/* Technology Stack */}
              {project.tech && project.tech.length > 0 && (
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.85rem" }}>
                    <Cpu size={14} style={{ color: "var(--secondary)" }} />
                    <span className="font-mono-meta" style={{ fontSize: "0.72rem" }}>TECHNOLOGY STACK</span>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                    {project.tech.map((t, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.74rem",
                          padding: "0.34rem 0.72rem",
                          background: "var(--bg-surface)",
                          border: "1px solid var(--glass-border)",
                          borderRadius: "6px",
                          color: "var(--text-primary)",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* External Store / Code Links */}
              {(project.git || project.external || project.appleLink) && (
                <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", paddingTop: "0.4rem" }}>
                  {project.external && (
                    <a href={project.external} target="_blank" rel="noreferrer" className="btn-primary">
                      {isPlayStore ? <Play size={15} fill="currentColor" /> : <ArrowUpRight size={16} />}
                      {isPlayStore ? "Open on Play Store" : "View Live"}
                    </a>
                  )}
                  {project.appleLink && (
                    <a href={project.appleLink} target="_blank" rel="noreferrer" className="btn-ghost">
                      <Apple size={16} fill="currentColor" /> Open on App Store
                    </a>
                  )}
                  {project.git && (
                    <a href={project.git} target="_blank" rel="noreferrer" className="btn-ghost">
                      <Github size={16} /> View Repository
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.aside>

          <style>{`
            .project-drawer-panel {
              position: relative;
              z-index: 1;
              width: min(640px, 100vw);
              height: 100vh;
              overflow-y: auto;
              background: #111110;
              border-left: 1px solid rgba(244, 241, 234, 0.12);
              box-shadow: -24px 0 70px rgba(0, 0, 0, 0.85);
            }
            .drawer-content-body {
              padding: 2rem;
              display: flex;
              flex-direction: column;
              gap: 1.85rem;
            }
            @media (max-width: 640px) {
              .drawer-content-body { padding: 1.35rem; }
            }
          `}</style>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectDrawer;
