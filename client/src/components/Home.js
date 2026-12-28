import React, { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Github, Linkedin, Mail, ArrowDownRight, ArrowUpRight, FileText, Gamepad2 } from "lucide-react";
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
import ProjectDrawer from "./ProjectDrawer";
import PlayArena from "./PlayArena";
import { PROJECTS_DATA } from "../data/projects";

const PROJECT_FILTERS = ["All", "SaaS & Desktop", "Enterprise", "Mobile"];

const Home = ({ introDone = true }) => {
  const heroRef = useRef(null);
  const [heroCursor, setHeroCursor] = useState({ x: 0, y: 0, active: false });
  const [activeProject, setActiveProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === activeFilter);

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
                style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", alignItems: "center", marginBottom: "2.5rem" }}
              >
                <button type="button" onClick={() => scrollToSection("resume-section")} className="btn-primary">
                  <FileText size={16} /> View Resume <ArrowUpRight size={16} />
                </button>
                <button type="button" onClick={() => scrollToSection("project")} className="btn-ghost">
                  Selected Work <ArrowDownRight size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection("play")}
                  className="btn-play-entry"
                >
                  <Gamepad2 size={16} /> Let&apos;s Play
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
                  Detailed case{" "}
                  <span className="font-serif-italic" style={{ color: "var(--primary)" }}>
                    studies.
                  </span>
                </h2>
              </div>
              <p className="section-lead">
                Click any project to inspect its architecture, development milestones, and toughest technical debugging challenges.
              </p>
            </div>

            {/* Domain Filter Bar */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem", marginBottom: "2rem" }}>
              {PROJECT_FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                const count =
                  filter === "All"
                    ? PROJECTS_DATA.length
                    : PROJECTS_DATA.filter((p) => p.category === filter).length;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`filter-pill ${isActive ? "filter-pill-active" : ""}`}
                  >
                    <span>{filter}</span>
                    <span style={{ opacity: 0.65 }}>{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-3">
              {filteredProjects.map((p, i) => (
                <Projects
                  key={p.id}
                  index={i}
                  proname={p.name}
                  discrip={p.desc}
                  gitlink={p.git}
                  linkedinlink={p.external}
                  appleLink={p.appleLink}
                  role={p.role}
                  tech={p.tech.slice(0, 5)}
                  badge={p.badge}
                  onSelect={() => setActiveProject(p)}
                />
              ))}
            </div>
          </div>
        </section>

        <ProjectDrawer project={activeProject} onClose={() => setActiveProject(null)} />

        <section id="play">
          <PlayArena />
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
        .filter-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-mono);
          font-size: 0.74rem;
          padding: 0.5rem 0.95rem;
          border-radius: 999px;
          background: var(--bg-surface);
          color: var(--text-secondary);
          border: 1px solid var(--glass-border);
          cursor: pointer;
          transition: var(--transition);
        }
        .filter-pill:hover {
          border-color: rgba(244, 241, 234, 0.28);
          color: var(--text-primary);
        }
        .filter-pill-active {
          background: rgba(255, 77, 45, 0.14);
          border-color: var(--primary);
          color: var(--text-primary);
        }
        .btn-play-entry {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.85rem 1.5rem;
          border-radius: 999px;
          background: rgba(255, 77, 45, 0.12);
          border: 1px solid rgba(255, 77, 45, 0.45);
          color: var(--text-primary);
          font-family: var(--font-heading);
          font-size: 0.92rem;
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition);
        }
        .btn-play-entry svg {
          color: var(--primary);
        }
        .btn-play-entry:hover {
          background: var(--primary);
          border-color: var(--primary);
          color: #ffffff;
          transform: translateY(-2px);
          box-shadow: 0 12px 26px -10px var(--primary-glow);
        }
        .btn-play-entry:hover svg {
          color: #ffffff;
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

export default Home;
