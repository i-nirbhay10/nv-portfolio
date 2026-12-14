import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  ArrowUpRight,
  MessageCircle,
  Linkedin,
  Clock,
} from "lucide-react";
import SpotlightCard from "./SpotlightCard";

const TOPICS = [
  {
    id: "role",
    label: "Engineering Role",
    subject: "Software Engineer Opportunity",
    starter:
      "Hi Nirbhay, I came across your portfolio and would love to discuss a Software Engineer role with our team.",
  },
  {
    id: "project",
    label: "Product / Build",
    subject: "New Product Collaboration",
    starter:
      "Hi Nirbhay, I have a web/mobile product idea and would like to explore building it together.",
  },
  {
    id: "ai",
    label: "AI & Architecture",
    subject: "AI / System Architecture Discussion",
    starter:
      "Hi Nirbhay, I'd like to connect regarding backend architecture, real-time systems, or LLM integration.",
  },
  {
    id: "hello",
    label: "Quick Hello",
    subject: "Hello Nirbhay",
    starter:
      "Hi Nirbhay, loved your work and wanted to connect.",
  },
];

const Contact = () => {
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[0]);
  const [note, setNote] = useState(TOPICS[0].starter);
  const [copiedField, setCopiedField] = useState(null);
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setIstTime(formatted);
      } catch (e) {
        setIstTime("IST");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleTopicSelect = (topic) => {
    setSelectedTopic(topic);
    setNote(topic.starter);
  };

  const handleCopy = (value, field) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value);
    } else {
      const el = document.createElement("textarea");
      el.value = value;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const cleanMessage = note.trim() || selectedTopic.starter;
  const whatsappUrl = `https://wa.me/918787280055?text=${encodeURIComponent(cleanMessage)}`;
  const mailtoUrl = `mailto:nirbhayverma10@gmail.com?subject=${encodeURIComponent(
    selectedTopic.subject
  )}&body=${encodeURIComponent(cleanMessage)}`;
  const linkedinUrl = "https://www.linkedin.com/in/nirbhay-verma-441695217/";

  return (
    <div className="container">
      <div className="section-header">
        <div>
          <span className="section-index">08 / CONTACT</span>
          <h2 className="section-title">
            Start a{" "}
            <span className="font-serif-italic" style={{ color: "var(--primary)" }}>
              conversation.
            </span>
          </h2>
        </div>
        <p className="section-lead">
          Skip dead contact forms — pick a topic, tailor a quick note, and message me directly on WhatsApp, Email, or LinkedIn.
        </p>
      </div>

      <div className="contact-layout-grid">
        {/* Left: Direct Interactive Channel Launcher */}
        <SpotlightCard
          enableTilt={false}
          spotlightColor="rgba(255, 77, 45, 0.08)"
          style={{ padding: "2.25rem" }}
          className="contact-launcher-card"
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem", marginBottom: "1.5rem" }}>
            <span className="font-mono-meta" style={{ color: "var(--primary)" }}>
              01 {"//"} CHOOSE A TOPIC
            </span>
            <span className="font-mono-meta" style={{ fontSize: "0.7rem", color: "var(--status-green)" }}>
              ● DIRECT CHANNELS ONLY
            </span>
          </div>

          {/* Topic Selector Pills */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginBottom: "1.75rem" }}>
            {TOPICS.map((topic) => {
              const active = selectedTopic.id === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => handleTopicSelect(topic)}
                  className={`topic-pill ${active ? "topic-pill-active" : ""}`}
                >
                  {topic.label}
                </button>
              );
            })}
          </div>

          {/* Editable Pre-filled Starter Note */}
          <div style={{ marginBottom: "1.75rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.55rem" }}>
              <label htmlFor="direct-note" className="font-mono-meta" style={{ fontSize: "0.72rem" }}>
                02 {"//"} QUICK NOTE (EDITABLE)
              </label>
              <span className="font-mono-meta" style={{ fontSize: "0.68rem" }}>
                PRE-FILLS WHATSAPP &amp; EMAIL
              </span>
            </div>
            <textarea
              id="direct-note"
              rows={4}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="editorial-input"
              style={{ resize: "vertical", minHeight: "110px", lineHeight: 1.6 }}
            />
          </div>

          {/* Real Direct Launch Buttons */}
          <div>
            <span className="font-mono-meta" style={{ display: "block", marginBottom: "0.85rem", fontSize: "0.72rem" }}>
              03 {"//"} LAUNCH CONVERSATION
            </span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
                style={{ flex: "1 1 180px", justifyContent: "center" }}
              >
                <MessageCircle size={16} /> WhatsApp Chat <ArrowUpRight size={15} />
              </a>
              <a
                href={mailtoUrl}
                className="btn-ghost"
                style={{ flex: "1 1 160px", justifyContent: "center" }}
              >
                <Mail size={16} /> Open Email <ArrowUpRight size={15} />
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
                style={{ flex: "1 1 140px", justifyContent: "center" }}
              >
                <Linkedin size={16} /> LinkedIn <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </SpotlightCard>

        {/* Right: One-Click Copy Details & Live IST Clock */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {/* Live Local Status Card */}
          <div
            className="glass-card"
            style={{
              padding: "1.6rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.9rem",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="font-mono-meta" style={{ color: "var(--secondary)", fontSize: "0.72rem" }}>
                AVAILABILITY &amp; TIMEZONE
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: "var(--status-green)" }}>
                <Clock size={13} /> {istTime || "IST"} IST
              </span>
            </div>
            <p style={{ margin: 0, fontSize: "0.94rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
              Usually respond within a few hours for engineering opportunities, product discussions, and technical collaborations.
            </p>
          </div>

          {/* Direct Copy & Dial Channels */}
          <div className="glass-card" style={{ padding: "0 1.6rem" }}>
            <DirectDetailRow
              icon={<Mail size={17} />}
              label="Email Address"
              value="nirbhayverma10@gmail.com"
              href="mailto:nirbhayverma10@gmail.com"
              onCopy={() => handleCopy("nirbhayverma10@gmail.com", "email")}
              copied={copiedField === "email"}
            />
            <DirectDetailRow
              icon={<Phone size={17} />}
              label="Phone / WhatsApp"
              value="+91 8787280055"
              href="tel:+918787280055"
              onCopy={() => handleCopy("+91 8787280055", "phone")}
              copied={copiedField === "phone"}
            />
            <DirectDetailRow
              icon={<MapPin size={17} />}
              label="Base"
              value="Bangalore / Gorakhpur, India"
              isLast
            />
          </div>
        </div>
      </div>

      <style>{`
        .contact-layout-grid {
          display: grid;
          grid-template-columns: 1.35fr 0.9fr;
          gap: 1.75rem;
          align-items: start;
        }
        .topic-pill {
          font-family: var(--font-mono);
          font-size: 0.76rem;
          padding: 0.55rem 0.95rem;
          border-radius: 999px;
          background: var(--bg-main);
          color: var(--text-secondary);
          border: 1px solid var(--glass-border);
          cursor: pointer;
          transition: var(--transition);
        }
        .topic-pill:hover {
          border-color: rgba(244, 241, 234, 0.3);
          color: var(--text-primary);
        }
        .topic-pill-active {
          background: rgba(255, 77, 45, 0.14);
          border-color: var(--primary);
          color: var(--text-primary);
        }
        .editorial-input {
          width: 100%;
          padding: 0.95rem 1.05rem;
          background: var(--bg-main);
          border: 1px solid var(--glass-border);
          border-radius: 10px;
          color: var(--text-primary);
          font-family: var(--font-body);
          font-size: 0.94rem;
          outline: none;
          transition: border-color 0.25s ease;
        }
        .editorial-input:focus {
          border-color: var(--primary);
        }
        .copy-icon-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.4rem 0.7rem;
          border-radius: 7px;
          background: var(--bg-main);
          border: 1px solid var(--glass-border);
          color: var(--text-secondary);
          font-family: var(--font-mono);
          font-size: 0.7rem;
          cursor: pointer;
          transition: var(--transition);
          flex-shrink: 0;
        }
        .copy-icon-btn:hover {
          border-color: var(--primary);
          color: var(--text-primary);
        }
        @media (max-width: 960px) {
          .contact-layout-grid {
            grid-template-columns: 1fr;
          }
          .contact-launcher-card {
            padding: 1.5rem !important;
          }
        }
      `}</style>
    </div>
  );
};

const DirectDetailRow = ({ icon, label, value, href, onCopy, copied, isLast }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "1rem",
      padding: "1.25rem 0",
      borderBottom: isLast ? "none" : "1px solid var(--glass-border)",
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: "0.95rem", minWidth: 0 }}>
      <div
        style={{
          width: "38px",
          height: "38px",
          borderRadius: "9px",
          background: "var(--bg-main)",
          border: "1px solid var(--glass-border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--primary)",
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div style={{ minWidth: 0 }}>
        <span className="font-mono-meta" style={{ fontSize: "0.66rem", display: "block" }}>
          {label}
        </span>
        {href ? (
          <a
            href={href}
            style={{
              fontSize: "0.94rem",
              fontWeight: 500,
              color: "var(--text-primary)",
              wordBreak: "break-word",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "var(--primary)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-primary)"; }}
          >
            {value}
          </a>
        ) : (
          <span style={{ fontSize: "0.94rem", fontWeight: 500, color: "var(--text-primary)" }}>
            {value}
          </span>
        )}
      </div>
    </div>

    {onCopy && (
      <button type="button" onClick={onCopy} className="copy-icon-btn" aria-label={`Copy ${label}`}>
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="copied"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", color: "var(--status-green)" }}
            >
              <Check size={13} /> Copied
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}
            >
              <Copy size={13} /> Copy
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    )}
  </div>
);

export default Contact;
