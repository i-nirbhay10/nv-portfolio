import React, { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Github, Linkedin, Mail, ArrowDownRight, ArrowUpRight, FileText } from "lucide-react";
import About from "./About";
import Projects from "./Projects";
import Skill from "./Skill";
import Contact from "./Contact";
import Footer from "./Footer";
import WorkExperience from "./WorkExperience";
import Services from "./Services";
import Testimonials from "./Testimonials";
import Stats from "./Stats";
import BackToTop from "./BackToTop";
import Process from "./Process";
import Resume from "./Resume";
import TechMarquee from "./TechMarquee";

const Home = ({ introDone = true }) => {
  const heroRef = useRef(null);
  const [heroCursor, setHeroCursor] = useState({ x: 0, y: 0, active: false });

  // Subtle architectural spring tilt for editorial portrait
  const portraitX = useMotionValue(0);
  const portraitY = useMotionValue(0);
  const rotateX = useSpring(useTransform(portraitY, [-0.5, 0.5], [6, -6]), { stiffness: 170, damping: 24 });
  const rotateY = useSpring(useTransform(portraitX, [-0.5, 0.5], [-6, 6]), { stiffness: 170, damping: 24 });

  const handleHeroMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    setHeroCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handlePortraitMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      portraitX.set((e.clientX - rect.left) / rect.width - 0.5);
      portraitY.set((e.clientY - rect.top) / rect.height - 0.5);
    }
  };

  const handlePortraitLeave = () => {
    portraitX.set(0);
    portraitY.set(0);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <div className="bg-main">
      <BackToTop />

      {/* Editorial Hero Section */}
      <section
        id="home"
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={() => setHeroCursor((prev) => ({ ...prev, active: false }))}
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
          paddingTop: "6.5rem",
          paddingBottom: "4.5rem",
        }}
      >
        {/* Subtle Hairline Architectural Grid */}
        <div
          aria-hidden="true"
          className="hero-grid-bg"
          style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none" }}
        />

        {/* Warm Studio Key-Light Spotlight */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            pointerEvents: "none",
            opacity: heroCursor.active ? 1 : 0,
            transition: "opacity 0.45s ease",
            background: `radial-gradient(640px circle at ${heroCursor.x}px ${heroCursor.y}px, rgba(255, 77, 45, 0.075), rgba(230, 184, 122, 0.035) 38%, transparent 70%)`,
          }}
        />

        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          {/* Top Metadata Strip */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="hero-meta-strip"
          >
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem" }}>
              <span style={{ position: "relative", display: "inline-flex", width: "8px", height: "8px" }}>
                <span
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "50%",
                    background: "var(--status-green)",
                    animation: "pulseRing 2.4s cubic-bezier(0.24, 0, 0.38, 1) infinite",
                  }}
                />
                <span style={{ position: "relative", width: "8px", height: "8px", borderRadius: "50%", background: "var(--status-green)" }} />
              </span>
              <span className="font-mono-meta" style={{ color: "var(--text-primary)" }}>
                NIRBHAY VERMA — SOFTWARE ENGINEER
              </span>
            </div>
            <span className="font-mono-meta">BANGALORE, INDIA • 3+ YEARS IN PRODUCTION</span>
          </motion.div>

          <div className="hero-editorial-grid">
            {/* Left: Authoritative Editorial Typography */}
            <motion.div variants={containerVariants} initial="hidden" animate={introDone ? "visible" : "hidden"}>
              <motion.h1
                variants={itemVariants}
                style={{
                  fontSize: "clamp(2.75rem, 6.2vw, 5.15rem)",
                  lineHeight: 1.02,
                  letterSpacing: "-0.04em",
                  fontWeight: 600,
                  marginBottom: "1.75rem",
                }}
              >
                Engineering{" "}
                <span className="font-serif-italic" style={{ color: "var(--primary)", fontSize: "1.08em" }}>
                  resilient
                </span>{" "}
                software across web, mobile &amp;{" "}
                <span className="font-serif-italic" style={{ color: "var(--secondary)", fontSize: "1.06em" }}>
                  AI systems.
                </span>
              </motion.h1>

              <motion.p
                variants={itemVariants}
                style={{
                  color: "var(--text-secondary)",
                  fontSize: "1.08rem",
                  maxWidth: "580px",
                  marginBottom: "2.25rem",
                  lineHeight: 1.72,
                }}
              >
                Software Engineer with 3 years of experience shipping production applications at{" "}
                <strong style={{ color: "var(--text-primary)", fontWeight: 500 }}>Devout Growth Media Pvt. Ltd.</strong>{" "}
                Working across TypeScript, JavaScript, Java, Kotlin, SQL, scalable APIs, real-time workflows, databases, payment gateways, and LLM capabilities — taking ownership from architecture and debugging through Google Play &amp; Apple App Store release.
              </motion.p>

              <motion.div
                variants={itemVariants}
                style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center", marginBottom: "2.5rem" }}
              >
                <button type="button" onClick={() => scrollToSection("resume-section")} className="btn-primary">
                  <FileText size={16} /> View Resume <ArrowUpRight size={16} />
                </button>
                <button type="button" onClick={() => scrollToSection("project")} className="btn-ghost">
                  Selected Work <ArrowDownRight size={16} />
                </button>
              </motion.div>

              {/* Editorial Social Row */}
              <motion.div
                variants={itemVariants}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1.5rem",
                  flexWrap: "wrap",
                  paddingTop: "1.5rem",
                  borderTop: "1px solid var(--glass-border)",
                }}
              >
                <SocialLink href="https://github.com/i-nirbhay10" icon={<Github size={16} />} label="GitHub" />
                <SocialLink href="https://www.linkedin.com/in/nirbhay-verma-441695217/" icon={<Linkedin size={16} />} label="LinkedIn" />
                <SocialLink href="mailto:nirbhayverma10@gmail.com" icon={<Mail size={16} />} label="nirbhayverma10@gmail.com" />
              </motion.div>
            </motion.div>

            {/* Right: Framed Studio Portrait with Corner Registration Marks */}
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={introDone ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 28, scale: 0.97 }}
              transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              style={{ perspective: 1000 }}
            >
              <motion.div
                onMouseMove={handlePortraitMove}
                onMouseLeave={handlePortraitLeave}
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                className="editorial-portrait-card"
              >
                <div className="portrait-topbar">
                  <span className="font-mono-meta" style={{ fontSize: "0.68rem" }}>PORTRAIT // 01</span>
                  <span className="font-mono-meta" style={{ fontSize: "0.68rem", color: "var(--primary)" }}>
                    PLAY &amp; APP STORE
                  </span>
                </div>

                <div className="portrait-image-frame">
                  <img
                    src="myimg.jpeg"
                    alt="Nirbhay Verma"
                    className="portrait-img"
                  />
                </div>

                <div className="portrait-caption">
                  <div>
                    <div style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "0.95rem" }}>
                      Nirbhay Verma
                    </div>
                    <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
                      Full-Stack • Mobile • Backend • AI
                    </div>
                  </div>
                  <span className="font-mono-meta" style={{ color: "var(--secondary)", fontSize: "0.7rem" }}>
                    EST. 2023
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <div
        className="sections-container"
        style={{
          background: "var(--bg-secondary)",
          borderTop: "1px solid var(--glass-border)",
          position: "relative",
          zIndex: 2,
        }}
      >
        <TechMarquee />

        <Stats />

        <section id="about">
          <About />
        </section>

        <section id="services">
          <Services />
        </section>

        <section id="process">
          <Process />
        </section>

        <section id="WorkExperience">
          <WorkExperience />
        </section>

        <section id="skills">
          <Skill />
        </section>

        <section id="project">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-index">05 / SELECTED WORK</span>
                <h2 className="section-title">
                  Products built &amp;{" "}
                  <span className="font-serif-italic" style={{ color: "var(--primary)" }}>
                    shipped.
                  </span>
                </h2>
              </div>
              <p className="section-lead">
                From SaaS desktop platforms and EV charging ecosystems to consumer apps published on Google Play and the Apple App Store.
              </p>
            </div>
            <div className="grid grid-3">
              <ProjectWrapper />
            </div>
          </div>
        </section>

        <Resume />

        <section id="testimonials">
          <Testimonials />
        </section>

        <section id="contact">
          <Contact />
        </section>

        <Footer />
      </div>

      <style>{`
        .hero-meta-strip {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
          padding-bottom: 1.25rem;
          margin-bottom: 3rem;
          border-bottom: 1px solid var(--glass-border);
        }
        .hero-editorial-grid {
          display: grid;
          grid-template-columns: 1.3fr 0.85fr;
          gap: 4rem;
          align-items: center;
        }
        .editorial-portrait-card {
          background: var(--bg-surface);
          border: 1px solid var(--glass-border);
          border-radius: 16px;
          padding: 1rem;
          box-shadow: 0 30px 70px -30px rgba(0, 0, 0, 0.85);
          transition: border-color 0.3s ease;
        }
        .editorial-portrait-card:hover {
          border-color: rgba(244, 241, 234, 0.22);
        }
        .portrait-topbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.75rem;
          padding: 0 0.25rem;
        }
        .portrait-image-frame {
          border-radius: 10px;
          overflow: hidden;
          background: #1b1a17;
          aspect-ratio: 4 / 4.6;
        }
        .portrait-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          filter: saturate(0.86) contrast(1.04);
          transition: filter 0.45s ease, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .editorial-portrait-card:hover .portrait-img {
          filter: saturate(1.04) contrast(1.02);
          transform: scale(1.03);
        }
        .portrait-caption {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          padding: 0.9rem 0.25rem 0.2rem;
        }
        @media (max-width: 960px) {
          .hero-editorial-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .editorial-portrait-card {
            max-width: 400px;
          }
        }
      `}</style>
    </div>
  );
};

const SocialLink = ({ href, icon, label }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: "0.45rem",
      fontSize: "0.86rem",
      color: "var(--text-secondary)",
      fontFamily: "var(--font-mono)",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.color = "var(--primary)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.color = "var(--text-secondary)";
    }}
  >
    {icon}
    <span>{label}</span>
  </a>
);

const ProjectWrapper = () => {
  const projects = [
    {
      name: "Instagram Analytics Studio",
      desc: "Founded a hybrid SaaS product for Instagram profile analytics and public data extraction, pairing a local scraping engine with cloud-hosted SaaS workflows and a desktop application.",
      role: "Founder & Full-Stack Engineer",
      tech: ["Electron", "Next.js", "Node.js", "Express.js", "SaaS"],
      badge: "SaaS Product",
    },
    {
      name: "Saultee",
      desc: "Spearheading a multi-service business super app — defining scalable system architecture, technical direction, backend design, and coordinating cross-functional teams.",
      role: "Lead Engineer",
      tech: ["React Native", "Node.js", "REST APIs", "Architecture"],
      badge: "Super App",
    },
    {
      name: "Jouls Connect",
      desc: "EV charging and station management platform supporting Home & Out-of-Home modes with QR initiation, automated session billing (duration/kWh), PhonePe payments, and Google Maps navigation.",
      role: "Software Engineer",
      tech: ["Mobile", "Node.js", "PhonePe", "Google Maps", "QR"],
      badge: "EV Platform",
    },
    {
      name: "BookByBobis",
      desc: "Event discovery and ticket-booking app (Android & iOS) featuring real-time event management, SabPaisa payment gateway, OTP authentication, and multi-tier RBAC backend.",
      external: "https://play.google.com/store/apps/details?id=com.bookbybobis",
      appleLink: "https://apps.apple.com/in/app/bookbybobis/id6760219745",
      role: "Full-Stack & Mobile Engineer",
      tech: ["Android & iOS", "Node.js", "SabPaisa", "OTP", "RBAC"],
      badge: "Play & App Store",
    },
    {
      name: "WENS Force",
      desc: "Workforce management solution for field operations and team productivity featuring real-time tracking, push notifications, and operational workflows.",
      external: "https://play.google.com/store/apps/details?id=com.wensforceportal.wensforce",
      role: "Software Engineer",
      tech: ["Mobile", "Firebase", "REST APIs"],
      badge: "Live on Play Store",
    },
    {
      name: "Bobis Entry",
      desc: "High-speed QR scanning and real-time ticket validation system built for event organizers to manage seamless venue access control.",
      external: "https://play.google.com/store/apps/details?id=com.bobisentry",
      role: "Software Engineer",
      tech: ["Mobile", "QR Workflows", "REST APIs"],
      badge: "Live on Play Store",
    },
  ];

  return projects.map((p, i) => (
    <Projects
      key={i}
      index={i}
      proname={p.name}
      discrip={p.desc}
      gitlink={p.git}
      linkedinlink={p.external}
      appleLink={p.appleLink}
      role={p.role}
      tech={p.tech}
      badge={p.badge}
    />
  ));
};

export default Home;
