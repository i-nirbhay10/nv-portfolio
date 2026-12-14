import React from "react";
import { motion } from "framer-motion";
import { Github, ArrowUpRight, Play, Apple } from "lucide-react";
import SpotlightCard from "./SpotlightCard";

const Projects = ({ index = 0, proname, gitlink, discrip, linkedinlink, appleLink, role, tech, badge, onSelect }) => {
  const isPlayStore = linkedinlink && linkedinlink.includes("play.google.com");
  const techList = Array.isArray(tech)
    ? tech
    : typeof tech === "string"
      ? tech.split(",").map((item) => item.trim()).filter(Boolean)
      : [];

  const formattedIndex = String(index + 1).padStart(2, "0");

  return (
    <SpotlightCard
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      whileHover={{ y: -5 }}
      spotlightColor="rgba(255, 77, 45, 0.085)"
      tiltIntensity={3.5}
      onClick={onSelect}
      style={{ height: "100%", padding: "1.85rem", cursor: onSelect ? "pointer" : "default" }}
    >
      {/* Top Editorial Index & Badge Row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "0.75rem",
          paddingBottom: "1rem",
          marginBottom: "1.25rem",
          borderBottom: "1px solid var(--glass-border)",
        }}
      >
        <span className="font-mono-meta" style={{ color: "var(--primary)", fontSize: "0.74rem" }}>
          {formattedIndex} {badge ? `// ${badge}` : ""}
        </span>
        <ArrowUpRight size={17} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
      </div>

      {/* Title & Role */}
      <h3 style={{ fontSize: "1.35rem", marginBottom: "0.3rem", lineHeight: 1.25 }}>
        {proname}
      </h3>
      {role && (
        <span
          className="font-mono-meta"
          style={{
            fontSize: "0.7rem",
            color: "var(--secondary)",
            display: "block",
            marginBottom: "1.1rem",
          }}
        >
          {role}
        </span>
      )}

      {/* Description */}
      <p style={{ color: "var(--text-secondary)", marginBottom: "1.4rem", fontSize: "0.93rem", flexGrow: 1, lineHeight: 1.65 }}>
        {discrip}
      </p>

      {/* Monospaced Tech Stack Pills */}
      {techList.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", marginBottom: "1.5rem" }}>
          {techList.map((item, idx) => (
            <span
              key={idx}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.71rem",
                padding: "0.26rem 0.6rem",
                background: "rgba(244, 241, 234, 0.03)",
                border: "1px solid var(--glass-border)",
                borderRadius: "5px",
                color: "var(--text-muted)",
              }}
            >
              {item}
            </span>
          ))}
        </div>
      )}

      {/* Action Footer */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "0.65rem",
          marginTop: "auto",
          paddingTop: "1.1rem",
          borderTop: "1px solid var(--glass-border)",
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", gap: "0.55rem", flexWrap: "wrap" }}>
          {gitlink && (
            <motion.a
              whileHover={{ y: -2 }}
              onClick={(e) => e.stopPropagation()}
              href={gitlink}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                fontSize: "0.76rem",
                fontFamily: "var(--font-mono)",
                fontWeight: 500,
                color: "var(--text-primary)",
                background: "var(--bg-accent)",
                padding: "0.45rem 0.85rem",
                borderRadius: "7px",
                border: "1px solid var(--glass-border)",
              }}
            >
              <Github size={13} /> Code
            </motion.a>
          )}
          {linkedinlink && (
            <motion.a
              whileHover={{ y: -2 }}
              onClick={(e) => e.stopPropagation()}
              href={linkedinlink}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                fontSize: "0.76rem",
                fontFamily: "var(--font-mono)",
                fontWeight: 500,
                color: "#0b0b0a",
                background: "var(--text-primary)",
                padding: "0.45rem 0.85rem",
                borderRadius: "7px",
              }}
            >
              {isPlayStore ? <Play size={12} fill="currentColor" /> : <ArrowUpRight size={13} />}
              {isPlayStore ? "Play Store" : "Live"}
            </motion.a>
          )}
          {appleLink && (
            <motion.a
              whileHover={{ y: -2 }}
              onClick={(e) => e.stopPropagation()}
              href={appleLink}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                fontSize: "0.76rem",
                fontFamily: "var(--font-mono)",
                fontWeight: 500,
                color: "var(--text-primary)",
                background: "transparent",
                padding: "0.45rem 0.85rem",
                borderRadius: "7px",
                border: "1px solid rgba(244, 241, 234, 0.22)",
              }}
            >
              <Apple size={13} fill="currentColor" />
              App Store
            </motion.a>
          )}
        </div>

        {onSelect && (
          <span
            className="font-mono-meta"
            style={{
              fontSize: "0.7rem",
              color: "var(--primary)",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.25rem",
              marginLeft: "auto",
            }}
          >
            CASE STUDY <ArrowUpRight size={13} />
          </span>
        )}
      </div>
    </SpotlightCard>
  );
};

export default Projects;
