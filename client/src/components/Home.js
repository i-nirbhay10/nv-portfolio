import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Download } from "lucide-react";
import Typewriter from "typewriter-effect";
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

const Home = () => {
  const getResume = () => {
    // Scrolls to the Dynamic Resume section instead of opening a hardcoded PDF
    const resumeSection = document.getElementById("resume-section");
    if (resumeSection) {
      resumeSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="bg-main">
      <BackToTop />
      
      {/* Hero Section */}
      <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '10%', left: '5%', width: '300px', height: '300px', background: 'var(--primary)', filter: 'blur(100px)', opacity: 0.1, zIndex: 0 }} className="animate-blob"></div>
        <div style={{ position: 'absolute', bottom: '10%', right: '5%', width: '300px', height: '300px', background: 'var(--accent)', filter: 'blur(100px)', opacity: 0.1, zIndex: 0 }} className="animate-blob"></div>

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="grid grid-2" style={{ alignItems: 'center' }}>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.span variants={itemVariants} className="text-gradient" style={{ fontWeight: 600, fontSize: '1.25rem', marginBottom: '1rem', display: 'block' }}>
                React Native Developer
              </motion.span>
              
              <motion.h1 variants={itemVariants} style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', lineHeight: 1.1, marginBottom: '1.5rem' }}>
                Building Modern, <br />
                <span className="text-gradient">Scalable Mobile Apps.</span>
              </motion.h1>

              <motion.div variants={itemVariants} style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', marginBottom: '2rem', height: '3.5rem' }}>
                <Typewriter
                  options={{
                    strings: [
                      "React Native Specialist",
                      "Android & iOS Developer",
                      "UI/UX Focused",
                      "Performance Minded",
                    ],
                    autoStart: true,
                    loop: true,
                    delay: 50,
                  }}
                />
              </motion.div>

              <motion.p variants={itemVariants} style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '600px', marginBottom: '2.5rem' }}>
                Currently building production-scale apps at <strong>Devout Growth Media</strong>. Focused on clean code, seamless user experiences, and efficient app architecture.
              </motion.p>

              <motion.div variants={itemVariants} style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                <button onClick={getResume} className="btn-primary">
                  View Resume <Download size={18} />
                </button>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <SocialIcon href="https://github.com/i-nirbhay10" icon={<Github size={22} />} color="#fff" />
                  <SocialIcon href="https://www.linkedin.com/in/nirbhay-verma-441695217/" icon={<Linkedin size={22} />} color="#0a66c2" />
                  <SocialIcon href="mailto:nirbhayverma10@gmail.com" icon={<Mail size={22} />} color="#ea4335" />
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{ display: 'flex', justifyContent: 'center' }}
            >
              <div className="hero-image-wrapper">
                <img 
                  src="myimg.jpeg" 
                  alt="Nirbhay" 
                  style={{ 
                    width: '100%', 
                    maxWidth: '400px', 
                    borderRadius: '2rem',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                    border: '1px solid rgba(255,255,255,0.1)'
                  }} 
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="sections-container" style={{ background: 'var(--bg-secondary)', borderRadius: '3rem 3rem 0 0', position: 'relative', zIndex: 2, marginTop: '-3rem', padding: '2rem 0' }}>
        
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
            <h2 className="section-title">Featured Projects</h2>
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
        .hero-image-wrapper {
          position: relative;
          padding: 1rem;
        }
        .hero-image-wrapper::after {
          content: '';
          position: absolute;
          inset: 0;
          border: 2px solid var(--primary);
          border-radius: 2.5rem;
          z-index: -1;
          transform: translate(20px, 20px);
          opacity: 0.3;
        }
        @media (max-width: 768px) {
          .grid-2 { grid-template-columns: 1fr; gap: 4rem; }
          .grid-3 { grid-template-columns: 1fr; }
          .section-title { font-size: 2rem; }
        }
      `}</style>
    </div>
  );
};

const SocialIcon = ({ href, icon, color }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noreferrer"
    style={{ 
      color: 'var(--text-secondary)', 
      transition: 'var(--transition)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}
    onMouseEnter={(e) => e.currentTarget.style.color = color}
    onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
  >
    {icon}
  </a>
);

const ProjectWrapper = () => {
    const projects = [
        {
          name: "WENS Force",
          desc: "Workforce management solution for operations and team productivity. Real-time tracking and team coordination.",
          external: "https://play.google.com/store/apps/details?id=com.wensforceportal.wensforce",
          role: "React Native Developer",
          tech: "Firebase, REST APIs"
        },
        {
          name: "BookByBobis",
          desc: "Modern event discovery and booking platform for concerts and live experiences. Secure payment integration.",
          external: "https://play.google.com/store/apps/details?id=com.bookbybobis",
          appleLink: "https://apps.apple.com/in/app/bookbybobis/id6760219745",
          role: "React Native Developer",
          tech: "Node.js, SabPaisa"
        },
        {
          name: "Bobis Entry",
          desc: "Entry management system for event organizers. High-speed QR scanning and real-time validation.",
          external: "https://play.google.com/store/apps/details?id=com.bobisentry",
          role: "React Native Developer",
          tech: "React Native, APIs"
        },
        {
          name: "Vote Sure",
          desc: "Privacy-first survey platform with secure backend and zero data collection policy.",
          git: "https://github.com/i-nirbhay10",
          role: "Full Stack Developer",
          tech: "Node.js, MongoDB"
        },
        {
          name: "Saultee",
          desc: "Business Super App (In Progress) integrating marketing, content, and automation tools.",
          role: "Lead Developer",
          tech: "Scalable Architecture"
        }
    ];

    return projects.map((p, i) => (
        <Projects 
            key={i}
            proname={p.name}
            discrip={p.desc}
            gitlink={p.git}
            linkedinlink={p.external}
            appleLink={p.appleLink}
            role={p.role}
        />
    ));
};

export default Home;
