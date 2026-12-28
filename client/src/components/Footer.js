import React from "react";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { Link } from "react-scroll";

const Footer = () => {
  return (
    <footer
      style={{
        background: "var(--bg-main)",
        borderTop: "1px solid var(--glass-border)",
        padding: "4.5rem 0 2.25rem",
      }}
    >
      <div className="container">
        <div className="grid grid-3" style={{ gap: "3rem", marginBottom: "3.5rem" }}>
          <div>
            <h3 style={{ fontSize: "1.4rem", marginBottom: "1rem", letterSpacing: "-0.04em" }}>
              NIRBHAY<span style={{ color: "var(--primary)" }}>.</span>
            </h3>
            <p style={{ color: "var(--text-secondary)", marginBottom: "1.75rem", fontSize: "0.92rem", lineHeight: 1.68 }}>
              Software Engineer building scalable web, mobile, desktop, real-time, and AI-enabled production systems.
            </p>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              <FooterSocialLink href="https://github.com/i-nirbhay10" icon={<Github size={17} />} label="GitHub" />
              <FooterSocialLink href="https://www.linkedin.com/in/nirbhay-verma-441695217/" icon={<Linkedin size={17} />} label="LinkedIn" />
              <FooterSocialLink href="mailto:nirbhayverma10@gmail.com" icon={<Mail size={17} />} label="Email" />
            </div>
          </div>

          <div>
            <span className="font-mono-meta" style={{ display: "block", marginBottom: "1.25rem", color: "var(--secondary)" }}>
              INDEX
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <FooterLink to="home">Home</FooterLink>
              <FooterLink to="about">About</FooterLink>
              <FooterLink to="skills">Stack</FooterLink>
              <FooterLink to="project">Selected Work</FooterLink>
              <FooterLink to="play">Let&apos;s Play</FooterLink>
              <FooterLink to="resume-section">Resume</FooterLink>
              <FooterLink to="contact">Contact</FooterLink>
            </div>
          </div>

          <div>
            <span className="font-mono-meta" style={{ display: "block", marginBottom: "1.25rem", color: "var(--secondary)" }}>
              AVAILABILITY
            </span>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem", lineHeight: 1.65 }}>
              Based in India • Open to onsite (Bangalore) and remote engineering roles worldwide.
            </p>
            <div
              style={{
                marginTop: "1.5rem",
                padding: "1.1rem 1.25rem",
                background: "var(--bg-surface)",
                border: "1px solid var(--glass-border)",
                borderRadius: "10px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: "0.86rem", color: "var(--text-secondary)" }}>Have a role or project?</span>
              <Link
                to="contact"
                smooth={true}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.25rem",
                  color: "var(--primary)",
                  fontWeight: 600,
                  fontSize: "0.86rem",
                  cursor: "pointer",
                }}
              >
                Let&apos;s talk <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
            borderTop: "1px solid var(--glass-border)",
            paddingTop: "1.75rem",
          }}
        >
          <p className="font-mono-meta" style={{ fontSize: "0.72rem" }}>
            © {new Date().getFullYear()} NIRBHAY VERMA. ALL RIGHTS RESERVED.
          </p>
          <p className="font-mono-meta" style={{ fontSize: "0.72rem" }}>
            CRAFTED WITH PRECISION
          </p>
        </div>
      </div>
    </footer>
  );
};

const FooterLink = ({ to, children }) => (
  <Link
    to={to}
    smooth={true}
    offset={-70}
    style={{ color: "var(--text-secondary)", cursor: "pointer", fontSize: "0.92rem", transition: "var(--transition)" }}
    onMouseEnter={(e) => { e.target.style.color = "var(--primary)"; }}
    onMouseLeave={(e) => { e.target.style.color = "var(--text-secondary)"; }}
  >
    {children}
  </Link>
);

const FooterSocialLink = ({ href, icon, label }) => (
  <a
    href={href}
    aria-label={label}
    target="_blank"
    rel="noreferrer"
    style={{
      width: "38px",
      height: "38px",
      borderRadius: "8px",
      background: "var(--bg-surface)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "var(--text-secondary)",
      transition: "var(--transition)",
      border: "1px solid var(--glass-border)",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.borderColor = "var(--primary)";
      e.currentTarget.style.color = "var(--primary)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.borderColor = "var(--glass-border)";
      e.currentTarget.style.color = "var(--text-secondary)";
    }}
  >
    {icon}
  </a>
);

export default Footer;
