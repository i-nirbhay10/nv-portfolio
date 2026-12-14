import React from "react";
import { motion } from "framer-motion";

const Testimonials = () => {
  const reviews = [
    {
      initials: "DG",
      name: "Team Lead @ Devout Growth Media",
      role: "Engineering Lead",
      content:
        "Nirbhay's ability to handle complex full-stack, mobile, and backend architectures and resolve production issues end-to-end is impressive. A key asset to our engineering team.",
    },
    {
      initials: "JE",
      name: "Tech Lead @ Jouls Ecotech",
      role: "Former Manager",
      content:
        "Highly dedicated software engineer with strong command over full-stack and mobile development. His work on our EV charging platform and payment workflows drove real-world reliability.",
    },
    {
      initials: "PO",
      name: "Product Owner",
      role: "Project Partner",
      content:
        "Excellent ownership from architecture and debugging through Play Store and App Store release. Nirbhay transforms business requirements into clean, scalable systems.",
    },
  ];

  return (
    <div className="container">
      <div className="section-header">
        <div>
          <span className="section-index">07 / ENDORSEMENTS</span>
          <h2 className="section-title">
            Colleague{" "}
            <span className="font-serif-italic" style={{ color: "var(--primary)" }}>
              notes.
            </span>
          </h2>
        </div>
        <p className="section-lead">
          Perspectives from engineering leads and product partners I have shipped production software alongside.
        </p>
      </div>

      <div className="grid grid-3" style={{ gap: "1.5rem" }}>
        {reviews.map((review, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="glass-card"
            style={{
              padding: "2rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <span
                className="font-serif-italic"
                style={{
                  fontSize: "3rem",
                  lineHeight: 0.8,
                  color: "var(--primary)",
                  display: "block",
                  marginBottom: "1rem",
                }}
              >
                &ldquo;
              </span>
              <p
                style={{
                  color: "var(--text-primary)",
                  marginBottom: "2rem",
                  lineHeight: 1.7,
                  fontSize: "0.96rem",
                  opacity: 0.92,
                }}
              >
                {review.content}
              </p>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.9rem",
                paddingTop: "1.25rem",
                borderTop: "1px solid var(--glass-border)",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "var(--bg-accent)",
                  border: "1px solid var(--glass-border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  color: "var(--secondary)",
                  flexShrink: 0,
                }}
              >
                {review.initials}
              </div>
              <div>
                <h4 style={{ fontSize: "0.94rem", margin: 0 }}>{review.name}</h4>
                <p className="font-mono-meta" style={{ fontSize: "0.68rem", margin: "0.15rem 0 0" }}>
                  {review.role}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
