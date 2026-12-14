import React from "react";
import { motion } from "framer-motion";

const Process = () => {
  const steps = [
    {
      num: "01",
      title: "Discovery",
      desc: "Aligning on product goals, technical constraints, and core operational workflows.",
    },
    {
      num: "02",
      title: "Architecture",
      desc: "Defining scalable system design, database schemas, API contracts, and user flows.",
    },
    {
      num: "03",
      title: "Engineering",
      desc: "Shipping maintainable full-stack web, mobile, real-time, and AI-enabled systems.",
    },
    {
      num: "04",
      title: "Testing & Release",
      desc: "Debugging across layers, CI/CD automation, and production releases to web & app stores.",
    },
  ];

  return (
    <div className="container">
      <div
        style={{
          borderTop: "1px solid var(--glass-border)",
          borderBottom: "1px solid var(--glass-border)",
          padding: "3rem 0",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "1rem", marginBottom: "2.5rem" }}>
          <span className="font-mono-meta" style={{ color: "var(--secondary)" }}>
            DELIVERY WORKFLOW
          </span>
          <span className="font-mono-meta">04-STAGE PRODUCTION CYCLE</span>
        </div>

        <div className="grid grid-4" style={{ gap: "1.5rem" }}>
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              style={{
                padding: "1.5rem",
                background: "var(--bg-surface)",
                border: "1px solid var(--glass-border)",
                borderRadius: "12px",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.78rem",
                  color: "var(--primary)",
                  display: "block",
                  marginBottom: "1rem",
                }}
              >
                {step.num}
              </span>
              <h4 style={{ fontSize: "1.12rem", marginBottom: "0.6rem" }}>{step.title}</h4>
              <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", lineHeight: 1.65, margin: 0 }}>
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Process;
