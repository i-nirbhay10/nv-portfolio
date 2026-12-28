import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { Menu, X, ArrowUpRight, Command, Gamepad2 } from "lucide-react";

const Nav = ({ onOpenPalette }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { idx: "01", name: "About", to: "about" },
    { idx: "02", name: "Capabilities", to: "services" },
    { idx: "03", name: "Experience", to: "WorkExperience" },
    { idx: "04", name: "Stack", to: "skills" },
    { idx: "05", name: "Work", to: "project" },
    { idx: "06", name: "Let's Play", to: "play", highlight: true },
    { idx: "07", name: "Resume", to: "resume-section" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: isScrolled ? "0.85rem 0" : "1.35rem 0",
        backgroundColor: isScrolled ? "rgba(11, 11, 10, 0.88)" : "transparent",
        backdropFilter: isScrolled ? "blur(14px)" : "none",
        WebkitBackdropFilter: isScrolled ? "blur(14px)" : "none",
        borderBottom: isScrolled ? "1px solid rgba(244, 241, 234, 0.08)" : "1px solid transparent",
        transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      {/* Scroll Progress Hairline */}
      <motion.div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "1.5px",
          background: "var(--primary)",
          transformOrigin: "0%",
          scaleX: scrollYProgress,
        }}
      />

      <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link
          to="home"
          spy={true}
          smooth={true}
          offset={-50}
          duration={450}
          style={{
            display: "inline-flex",
            alignItems: "baseline",
            gap: "0.15rem",
            cursor: "pointer",
            fontFamily: "var(--font-heading)",
            fontSize: "1.2rem",
            fontWeight: 700,
            letterSpacing: "-0.04em",
            color: "var(--text-primary)",
          }}
        >
          <span>NIRBHAY</span>
          <span style={{ color: "var(--primary)", fontSize: "1.4rem", lineHeight: 1 }}>.</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md-flex" style={{ display: "flex", alignItems: "center", gap: "1.45rem" }}>
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              spy={true}
              smooth={true}
              offset={-70}
              duration={450}
              className={link.highlight ? "nav-play-pill" : "nav-link-custom"}
              activeClass="nav-link-active"
              style={
                link.highlight
                  ? undefined
                  : {
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.35rem",
                      fontSize: "0.84rem",
                      fontWeight: 500,
                      cursor: "pointer",
                      color: "var(--text-secondary)",
                      transition: "var(--transition)",
                    }
              }
            >
              {link.highlight ? (
                <>
                  <Gamepad2 size={14} style={{ color: "var(--primary)" }} />
                  <span>{link.name}</span>
                </>
              ) : (
                <>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-muted)" }}>
                    {link.idx}
                  </span>
                  <span>{link.name}</span>
                </>
              )}
            </Link>
          ))}

          {onOpenPalette && (
            <button
              type="button"
              onClick={onOpenPalette}
              title="Open command palette (Ctrl+K)"
              className="nav-cmd-btn"
            >
              <Command size={12} />
              <span>K</span>
            </button>
          )}

          <Link
            to="contact"
            smooth={true}
            offset={-70}
            duration={450}
            className="nav-cta"
          >
            Let&apos;s Talk <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{
            background: "var(--bg-surface)",
            border: "1px solid var(--glass-border)",
            color: "var(--text-primary)",
            cursor: "pointer",
            padding: "0.55rem",
            borderRadius: "8px",
            display: "none",
          }}
          className="mobile-toggle"
        >
          {isMobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      <style>{`
        .nav-link-custom:hover,
        .nav-link-active {
          color: var(--text-primary) !important;
        }
        .nav-link-active span:first-child {
          color: var(--primary) !important;
        }
        .nav-cta {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.5rem 1rem;
          border-radius: 999px;
          background: var(--text-primary);
          color: #0b0b0a;
          font-family: var(--font-heading);
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition);
        }
        .nav-cta:hover {
          background: var(--primary);
          color: #ffffff;
        }
        .nav-cmd-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          padding: 0.42rem 0.65rem;
          border-radius: 7px;
          background: var(--bg-surface);
          border: 1px solid var(--glass-border);
          color: var(--text-secondary);
          font-family: var(--font-mono);
          font-size: 0.72rem;
          cursor: pointer;
          transition: var(--transition);
        }
        .nav-cmd-btn:hover {
          border-color: var(--primary);
          color: var(--text-primary);
        }
        .nav-play-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.38rem 0.8rem;
          border-radius: 999px;
          background: rgba(255, 77, 45, 0.1);
          border: 1px solid rgba(255, 77, 45, 0.35);
          color: var(--text-primary);
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition);
        }
        .nav-play-pill:hover {
          background: rgba(255, 77, 45, 0.2);
          border-color: var(--primary);
        }
        @media (max-width: 992px) {
          .hidden { display: none !important; }
          .mobile-toggle { display: flex !important; }
        }
        @media (min-width: 993px) {
          .md-flex { display: flex !important; }
        }
      `}</style>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            style={{
              position: "fixed",
              top: "72px",
              right: "1.25rem",
              left: "1.25rem",
              background: "#141311",
              borderRadius: "14px",
              padding: "1.5rem",
              border: "1px solid rgba(244, 241, 234, 0.14)",
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.7)",
              zIndex: 999,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  spy={true}
                  smooth={true}
                  offset={-70}
                  duration={450}
                  onClick={() => setIsMobileMenuOpen(false)}
                  activeClass="nav-link-active"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    fontSize: "1rem",
                    fontWeight: 500,
                    cursor: "pointer",
                    color: "var(--text-secondary)",
                    padding: "0.45rem 0",
                    borderBottom: "1px solid rgba(244, 241, 234, 0.06)",
                  }}
                >
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--primary)" }}>
                    {link.idx}
                  </span>
                  <span>{link.name}</span>
                </Link>
              ))}
              <Link
                to="contact"
                smooth={true}
                offset={-70}
                duration={450}
                onClick={() => setIsMobileMenuOpen(false)}
                className="btn-primary"
                style={{ justifyContent: "center", marginTop: "0.5rem" }}
              >
                Let&apos;s Talk <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Nav;
