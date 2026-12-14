import React from "react";
import { Smartphone, Globe, Sparkles, Database } from "lucide-react";
import SpotlightCard from "./SpotlightCard";

const Services = () => {
  const services = [
    {
      idx: "01",
      title: "Mobile Engineering (Android & iOS)",
      description:
        "Designing and shipping production mobile apps across Android and iOS with native platform tooling, QR workflows, push notifications, and Google Play & Apple App Store releases.",
      icon: <Smartphone size={22} />,
      features: ["Cross-Platform & Native", "Java, Kotlin & FCM", "Play & App Store"],
    },
    {
      idx: "02",
      title: "Web, Desktop & SaaS Systems",
      description:
        "Building scalable web platforms and cross-platform desktop SaaS products using TypeScript, Next.js, Electron, and modular cloud-ready architectures.",
      icon: <Globe size={22} />,
      features: ["TypeScript & Next.js", "Electron Desktop", "Hybrid Cloud SaaS"],
    },
    {
      idx: "03",
      title: "Backend, APIs & Databases",
      description:
        "Architecting high-availability backend services, REST APIs, real-time Socket.IO sync, Prisma ORM, OAuth/JWT & RBAC, and relational/document data stores.",
      icon: <Database size={22} />,
      features: ["REST & Socket.IO", "PostgreSQL, MySQL & MongoDB", "Supabase, Prisma & OAuth"],
    },
    {
      idx: "04",
      title: "AI / LLM & Integrations",
      description:
        "Integrating LLM-based conversational AI, NLP, and recommendation workflows alongside payment gateways (PhonePe, SabPaisa) and Google Maps services.",
      icon: <Sparkles size={22} />,
      features: ["LLM & Conversational AI", "Prompt Engineering & NLP", "Payments & Google Maps"],
    },
  ];

  return (
    <div className="container">
      <div className="section-header">
        <div>
          <span className="section-index">02 / CAPABILITIES</span>
          <h2 className="section-title">
            What I{" "}
            <span className="font-serif-italic" style={{ color: "var(--primary)" }}>
              engineer.
            </span>
          </h2>
        </div>
        <p className="section-lead">
          Full-lifecycle software engineering across mobile, web, desktop, backend infrastructure, and applied AI.
        </p>
      </div>

      <div className="grid grid-2" style={{ gap: "1.5rem" }}>
        {services.map((service, i) => (
          <SpotlightCard
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            tiltIntensity={3.5}
            spotlightColor="rgba(255, 77, 45, 0.08)"
            className="services-card"
            style={{ padding: "2.25rem" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.75rem" }}>
              <span className="font-mono-meta" style={{ color: "var(--primary)", fontSize: "0.76rem" }}>
                {service.idx} {"//"} DOMAIN
              </span>
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "10px",
                  background: "var(--bg-accent)",
                  border: "1px solid var(--glass-border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--text-primary)",
                }}
              >
                {service.icon}
              </div>
            </div>

            <h3 style={{ fontSize: "1.42rem", marginBottom: "0.85rem", lineHeight: 1.25 }}>
              {service.title}
            </h3>
            <p style={{ color: "var(--text-secondary)", marginBottom: "1.75rem", lineHeight: 1.68, fontSize: "0.94rem", flexGrow: 1 }}>
              {service.description}
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", paddingTop: "1.25rem", borderTop: "1px solid var(--glass-border)" }}>
              {service.features.map((feature, idx) => (
                <span
                  key={idx}
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.72rem",
                    padding: "0.3rem 0.7rem",
                    background: "rgba(244, 241, 234, 0.03)",
                    color: "var(--text-secondary)",
                    borderRadius: "6px",
                    border: "1px solid var(--glass-border)",
                  }}
                >
                  {feature}
                </span>
              ))}
            </div>
          </SpotlightCard>
        ))}
      </div>

      <style>{`
        @media (max-width: 640px) {
          .services-card { padding: 1.5rem !important; }
          .services-card h3 { font-size: 1.2rem !important; }
        }
      `}</style>
    </div>
  );
};

export default Services;
