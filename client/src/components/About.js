import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const About = () => {
  const education = [
    {
      degree: "B.Tech in Information Technology",
      school: "Dr. RML Awadh University, Faizabad",
      year: "2019 – 2023",
    },
    {
      degree: "Diploma in Computer Science and Engineering",
      school: "Maharana Pratap Polytechnic, Gorakhpur",
      year: "2017 – 2020",
    },
  ];

  const achievements = [
    "Published and maintained multiple production applications on the Google Play Store and Apple App Store.",
    "Delivered secure authentication, payment gateway, QR scanning and real-time tracking solutions.",
    "Built scalable web, mobile, and backend systems serving real-world business operations.",
  ];

  return (
    <div className="container">
      <div className="section-header">
        <div>
          <span className="section-index">01 / ABOUT</span>
          <h2 className="section-title">
            Ownership from architecture{" "}
            <span className="font-serif-italic" style={{ color: "var(--primary)" }}>
              through release.
            </span>
          </h2>
        </div>
        <p className="section-lead">
          Polyglot software engineering focused on reliability, clean architecture, and shipping products people use daily.
        </p>
      </div>

      <div className="grid grid-2" style={{ gap: "3.5rem", alignItems: "start" }}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <p
            style={{
              fontSize: "1.2rem",
              color: "var(--text-primary)",
              marginBottom: "1.4rem",
              lineHeight: 1.65,
              fontFamily: "var(--font-heading)",
              fontWeight: 500,
              letterSpacing: "-0.015em",
            }}
          >
            I work across the complete software development lifecycle — from product architecture and frontend interfaces to backend APIs, relational &amp; document databases, and troubleshooting complex production issues.
          </p>
          <p style={{ color: "var(--text-secondary)", marginBottom: "1.35rem", lineHeight: 1.75, fontSize: "0.97rem" }}>
            My engineering experience spans enterprise multi-vendor e-commerce monorepos, subscription SaaS platforms, Android &amp; iOS mobile applications, Electron desktop analytics software, and AI-assisted product architectures — working across TypeScript, JavaScript, Java, Kotlin, SQL, PostgreSQL, Prisma ORM, MongoDB, Supabase, Razorpay, PhonePe, SabPaisa, and LLM capabilities.
          </p>
          <p style={{ color: "var(--text-secondary)", marginBottom: "2.15rem", lineHeight: 1.75, fontSize: "0.97rem" }}>
            Currently at <strong style={{ color: "var(--text-primary)", fontWeight: 500 }}>Devout Growth Media Pvt. Ltd.</strong>, I focus on root-cause debugging, reliable state synchronization, maintainable system design, and shipping production releases to the web, Google Play Store, and Apple App Store.
          </p>

          <div
            style={{
              padding: "1.5rem",
              background: "var(--bg-surface)",
              border: "1px solid var(--glass-border)",
              borderRadius: "12px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "1rem",
            }}
          >
            <div>
              <span className="font-mono-meta" style={{ color: "var(--primary)", fontSize: "0.7rem" }}>
                CORE PRINCIPLE
              </span>
              <h4 style={{ margin: "0.35rem 0 0.25rem", fontSize: "1.05rem" }}>
                Production-first engineering
              </h4>
              <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", margin: 0 }}>
                Clean systems, fast debugging, and real-world operational scale.
              </p>
            </div>
            <ArrowUpRight size={20} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
          style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}
        >
          {/* Key Achievements */}
          <div>
            <span className="font-mono-meta" style={{ display: "block", marginBottom: "1.25rem", color: "var(--secondary)" }}>
              KEY ACHIEVEMENTS
            </span>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {achievements.map((item, i) => (
                <div
                  key={i}
                  style={{
                    padding: "1rem 0",
                    borderTop: "1px solid var(--glass-border)",
                    borderBottom: i === achievements.length - 1 ? "1px solid var(--glass-border)" : "none",
                    display: "grid",
                    gridTemplateColumns: "34px 1fr",
                    gap: "0.75rem",
                    alignItems: "baseline",
                  }}
                >
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--primary)" }}>
                    0{i + 1}
                  </span>
                  <span style={{ fontSize: "0.94rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <span className="font-mono-meta" style={{ display: "block", marginBottom: "1.25rem", color: "var(--secondary)" }}>
              EDUCATION
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
              {education.map((edu, i) => (
                <div
                  key={i}
                  style={{
                    padding: "1.25rem 1.4rem",
                    background: "var(--bg-surface)",
                    border: "1px solid var(--glass-border)",
                    borderRadius: "12px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: "1rem",
                    flexWrap: "wrap",
                  }}
                >
                  <div>
                    <h4 style={{ fontSize: "1rem", marginBottom: "0.25rem", color: "var(--text-primary)" }}>
                      {edu.degree}
                    </h4>
                    <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--text-secondary)" }}>
                      {edu.school}
                    </p>
                  </div>
                  <span className="font-mono-meta" style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>
                    {edu.year}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
