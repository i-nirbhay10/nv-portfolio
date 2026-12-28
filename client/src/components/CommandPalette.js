import React, { useEffect, useState, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Compass,
  Printer,
  Copy,
  MessageCircle,
  Github,
  Linkedin,
  Mail,
  Check,
  CornerDownLeft,
} from "lucide-react";

const CommandPalette = ({ isOpen, onClose, onToggle }) => {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2200);
  };

  const copyText = (text, label) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text);
    }
    showToast(`${label} copied`);
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const commands = useMemo(
    () => [
      {
        id: "export-pdf",
        group: "Actions",
        label: "Export Resume to PDF",
        hint: "A4 Print",
        icon: <Printer size={15} />,
        run: () => {
          window.dispatchEvent(new CustomEvent("export-resume-pdf"));
        },
      },
      {
        id: "copy-email",
        group: "Actions",
        label: "Copy Email Address",
        hint: "nirbhayverma10@gmail.com",
        icon: <Copy size={15} />,
        run: () => copyText("nirbhayverma10@gmail.com", "Email"),
      },
      {
        id: "copy-phone",
        group: "Actions",
        label: "Copy Phone Number",
        hint: "+91 8787280055",
        icon: <Copy size={15} />,
        run: () => copyText("+91 8787280055", "Phone"),
      },
      {
        id: "whatsapp",
        group: "Connect",
        label: "Start WhatsApp Chat",
        hint: "Direct",
        icon: <MessageCircle size={15} />,
        run: () =>
          window.open(
            "https://wa.me/918787280055?text=Hi%20Nirbhay%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect.",
            "_blank",
            "noreferrer"
          ),
      },
      {
        id: "email",
        group: "Connect",
        label: "Compose Email",
        hint: "mailto",
        icon: <Mail size={15} />,
        run: () => {
          window.location.href = "mailto:nirbhayverma10@gmail.com";
        },
      },
      {
        id: "github",
        group: "Connect",
        label: "Open GitHub Profile",
        hint: "i-nirbhay10",
        icon: <Github size={15} />,
        run: () => window.open("https://github.com/i-nirbhay10", "_blank", "noreferrer"),
      },
      {
        id: "linkedin",
        group: "Connect",
        label: "Open LinkedIn Profile",
        hint: "External",
        icon: <Linkedin size={15} />,
        run: () =>
          window.open(
            "https://www.linkedin.com/in/nirbhay-verma-441695217/",
            "_blank",
            "noreferrer"
          ),
      },
      { id: "nav-home", group: "Navigate", label: "Go to Top / Hero", hint: "00", icon: <Compass size={15} />, run: () => scrollTo("home") },
      { id: "nav-about", group: "Navigate", label: "Go to About", hint: "01", icon: <Compass size={15} />, run: () => scrollTo("about") },
      { id: "nav-services", group: "Navigate", label: "Go to Capabilities", hint: "02", icon: <Compass size={15} />, run: () => scrollTo("services") },
      { id: "nav-exp", group: "Navigate", label: "Go to Experience", hint: "03", icon: <Compass size={15} />, run: () => scrollTo("WorkExperience") },
      { id: "nav-skills", group: "Navigate", label: "Go to Technical Stack", hint: "04", icon: <Compass size={15} />, run: () => scrollTo("skills") },
      { id: "nav-projects", group: "Navigate", label: "Go to Selected Work", hint: "05", icon: <Compass size={15} />, run: () => scrollTo("project") },
      { id: "nav-play", group: "Navigate", label: "Go to Let's Play Arena", hint: "06", icon: <Compass size={15} />, run: () => scrollTo("play") },
      { id: "nav-resume", group: "Navigate", label: "Go to Curriculum Vitae", hint: "07", icon: <Compass size={15} />, run: () => scrollTo("resume-section") },
      { id: "nav-contact", group: "Navigate", label: "Go to Contact", hint: "09", icon: <Compass size={15} />, run: () => scrollTo("contact") },
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q) ||
        cmd.hint.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    const handleGlobalKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onToggle();
      }
    };
    window.addEventListener("keydown", handleGlobalKey);
    return () => window.removeEventListener("keydown", handleGlobalKey);
  }, [onToggle]);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => {
        if (inputRef.current) inputRef.current.focus();
      }, 40);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const execute = (cmd) => {
    if (!cmd) return;
    onClose();
    cmd.run();
  };

  const handleInputKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      execute(filtered[activeIndex]);
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <div
            className="no-print"
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 10030,
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "center",
              padding: "12vh 1rem 1rem",
            }}
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={onClose}
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(5, 5, 4, 0.72)",
                backdropFilter: "blur(6px)",
                WebkitBackdropFilter: "blur(6px)",
              }}
            />

            {/* Palette Box */}
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: "relative",
                zIndex: 1,
                width: "100%",
                maxWidth: "560px",
                background: "#141311",
                border: "1px solid rgba(244, 241, 234, 0.16)",
                borderRadius: "14px",
                overflow: "hidden",
                boxShadow: "0 30px 80px rgba(0, 0, 0, 0.82)",
              }}
            >
              {/* Search Header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  padding: "1rem 1.25rem",
                  borderBottom: "1px solid var(--glass-border)",
                }}
              >
                <Search size={17} style={{ color: "var(--primary)", flexShrink: 0 }} />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Type a command or jump to section..."
                  style={{
                    flex: 1,
                    background: "transparent",
                    border: "none",
                    outline: "none",
                    color: "var(--text-primary)",
                    fontSize: "0.96rem",
                    fontFamily: "var(--font-body)",
                  }}
                />
                <span
                  className="font-mono-meta"
                  style={{
                    fontSize: "0.66rem",
                    padding: "0.2rem 0.45rem",
                    borderRadius: "5px",
                    border: "1px solid var(--glass-border)",
                  }}
                >
                  ESC
                </span>
              </div>

              {/* Command List */}
              <div style={{ maxHeight: "340px", overflowY: "auto", padding: "0.5rem" }}>
                {filtered.length === 0 ? (
                  <div
                    className="font-mono-meta"
                    style={{ textAlign: "center", padding: "2rem 1rem", fontSize: "0.76rem" }}
                  >
                    No matching commands
                  </div>
                ) : (
                  filtered.map((cmd, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={cmd.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => execute(cmd)}
                        style={{
                          width: "100%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "0.75rem",
                          padding: "0.72rem 0.85rem",
                          borderRadius: "9px",
                          border: "none",
                          background: isActive ? "rgba(255, 77, 45, 0.12)" : "transparent",
                          color: isActive ? "var(--text-primary)" : "var(--text-secondary)",
                          cursor: "pointer",
                          textAlign: "left",
                          transition: "background 0.15s ease, color 0.15s ease",
                        }}
                      >
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "0.7rem", fontSize: "0.9rem" }}>
                          <span style={{ color: isActive ? "var(--primary)" : "var(--text-muted)", display: "inline-flex" }}>
                            {cmd.icon}
                          </span>
                          <span>{cmd.label}</span>
                        </span>
                        <span
                          className="font-mono-meta"
                          style={{
                            fontSize: "0.68rem",
                            color: isActive ? "var(--primary)" : "var(--text-muted)",
                          }}
                        >
                          {cmd.hint}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>

              {/* Footer Hint */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "0.65rem 1.15rem",
                  borderTop: "1px solid var(--glass-border)",
                  background: "#0f0f0e",
                }}
              >
                <span className="font-mono-meta" style={{ fontSize: "0.66rem" }}>
                  ↑↓ NAVIGATE
                </span>
                <span
                  className="font-mono-meta"
                  style={{ fontSize: "0.66rem", display: "inline-flex", alignItems: "center", gap: "0.3rem" }}
                >
                  <CornerDownLeft size={11} /> RUN COMMAND
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Subtle Bottom Toast for Copy Feedback */}
      <AnimatePresence>
        {toast && (
          <motion.div
            className="no-print"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            style={{
              position: "fixed",
              bottom: "2rem",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 10040,
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.65rem 1.15rem",
              borderRadius: "999px",
              background: "#181715",
              border: "1px solid rgba(56, 201, 118, 0.4)",
              color: "var(--text-primary)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.78rem",
              boxShadow: "0 16px 40px rgba(0, 0, 0, 0.65)",
            }}
          >
            <Check size={14} style={{ color: "var(--status-green)" }} />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CommandPalette;
