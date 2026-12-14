import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import SpotlightCard from "./SpotlightCard";

const WorkExperience = () => {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  const experiences = [
    {
      role: "Software Engineer",
      company: "Devout Growth Media Pvt. Ltd.",
      period: "Dec 2024 – Present",
      location: "Bangalore, India",
      description:
        "Designing, building, and maintaining production-grade web and mobile applications across frontend, backend, and deployment layers.",
      points: [
        "Develop and deploy production-grade web and mobile applications using React, React Native, Node.js and REST APIs.",
        "Design and integrate backend services, authentication systems, session management and third-party APIs for production use.",
        "Implement secure authentication, payment integrations, push notifications, QR-based workflows and real-time features.",
        "Diagnose and resolve production issues across application, API, authentication and deployment layers.",
        "Improve stability, performance and maintainability through architecture optimisation, debugging, testing and code-quality practices.",
      ],
      current: true,
    },
    {
      role: "Software Engineer",
      company: "Jouls Ecotech",
      period: "Dec 2023 – Nov 2024",
      location: "Jaipur, India",
      description:
        "Designed and engineered an end-to-end EV charging platform supporting home and public charging operations.",
      points: [
        "Designed and built an EV charging platform for home and public charging workflows.",
        "Developed application and backend workflows for charging sessions, station management, pricing and billing.",
        "Implemented secure authentication, payment integrations, push notifications and QR-based workflows.",
        "Integrated Google Maps for charging-station discovery and navigation.",
        "Delivered production functionality across frontend, backend, database and third-party service integrations.",
      ],
      current: false,
    },
  ];

  return (
    <div className="container">
      <div className="section-header">
        <div>
          <span className="section-index">03 / EXPERIENCE</span>
          <h2 className="section-title">
            Career{" "}
            <span className="font-serif-italic" style={{ color: "var(--primary)" }}>
              timeline.
            </span>
          </h2>
        </div>
        <p className="section-lead">
          Shipping production software across consumer mobile apps, EV infrastructure, and multi-service platforms.
        </p>
      </div>

      <div ref={timelineRef} className="timeline-container" style={{ position: "relative", paddingLeft: "2.25rem" }}>
        {/* Static Hairline Rail */}
        <div
          style={{
            position: "absolute",
            left: "0",
            top: "0.5rem",
            bottom: "0",
            width: "1px",
            background: "var(--glass-border)",
          }}
        />

        {/* Scroll-Linked Vermilion Beam */}
        <motion.div
          style={{
            position: "absolute",
            left: "0",
            top: "0.5rem",
            bottom: "0",
            width: "2px",
            originY: 0,
            scaleY,
            background: "linear-gradient(to bottom, var(--primary), var(--secondary))",
          }}
        />

        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: i * 0.1 }}
            style={{ position: "relative", marginBottom: i === experiences.length - 1 ? "0" : "2.5rem" }}
          >
            {/* Node Marker */}
            <div
              style={{
                position: "absolute",
                left: "-2.25rem",
                top: "1.85rem",
                width: "11px",
                height: "11px",
                borderRadius: "50%",
                background: exp.current ? "var(--primary)" : "var(--bg-secondary)",
                border: `2px solid ${exp.current ? "var(--primary)" : "var(--text-muted)"}`,
                transform: "translateX(-45%)",
                zIndex: 2,
              }}
            >
              {exp.current && (
                <span
                  style={{
                    position: "absolute",
                    inset: "-4px",
                    borderRadius: "50%",
                    border: "1.5px solid var(--primary)",
                    animation: "pulseRing 2.2s cubic-bezier(0.24, 0, 0.38, 1) infinite",
                  }}
                />
              )}
            </div>

            <SpotlightCard
              enableTilt={false}
              spotlightColor="rgba(255, 77, 45, 0.075)"
              className="experience-card"
              style={{ padding: "2.25rem" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: "1rem",
                  paddingBottom: "1.25rem",
                  marginBottom: "1.25rem",
                  borderBottom: "1px solid var(--glass-border)",
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap", marginBottom: "0.35rem" }}>
                    <h3 style={{ fontSize: "1.45rem", margin: 0 }}>{exp.company}</h3>
                    {exp.current && (
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.68rem",
                          padding: "0.2rem 0.55rem",
                          background: "rgba(255, 77, 45, 0.12)",
                          color: "var(--primary)",
                          border: "1px solid rgba(255, 77, 45, 0.3)",
                          borderRadius: "4px",
                          fontWeight: 600,
                          letterSpacing: "0.06em",
                        }}
                      >
                        CURRENT
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: "0.98rem", color: "var(--secondary)", fontWeight: 500 }}>
                    {exp.role}
                  </div>
                </div>

                <div style={{ textAlign: "right" }} className="experience-meta">
                  <div className="font-mono-meta" style={{ color: "var(--text-primary)", fontSize: "0.76rem" }}>
                    {exp.period}
                  </div>
                  <div className="font-mono-meta" style={{ fontSize: "0.72rem", marginTop: "0.25rem" }}>
                    {exp.location}
                  </div>
                </div>
              </div>

              <p style={{ color: "var(--text-primary)", marginBottom: "1.25rem", fontSize: "0.96rem", opacity: 0.9 }}>
                {exp.description}
              </p>

              <ul style={{ display: "grid", gap: "0.65rem", margin: 0, padding: 0 }}>
                {exp.points.map((point, idx) => (
                  <li
                    key={idx}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "16px 1fr",
                      gap: "0.65rem",
                      alignItems: "baseline",
                      color: "var(--text-secondary)",
                      fontSize: "0.93rem",
                      lineHeight: 1.6,
                    }}
                  >
                    <span style={{ color: "var(--primary)", fontFamily: "var(--font-mono)", fontSize: "0.8rem" }}>—</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>

      <style>{`
        @media (max-width: 640px) {
          .timeline-container { padding-left: 1.25rem !important; }
          .experience-card { padding: 1.5rem !important; }
          .experience-meta { text-align: left !important; }
        }
      `}</style>
    </div>
  );
};

export default WorkExperience;
