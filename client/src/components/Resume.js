import React from "react";
import { motion } from "framer-motion";
import { Printer, Mail, Phone, MapPin, Globe } from "lucide-react";

/**
 * RESUME COMPONENT
 * Final logic: Using high-compatibility print selectors that avoid overlapping
 * and repeated pages caused by 'fixed' positioning.
 */
const Resume = () => {
  const experience = [
    {
      role: "React Native Developer",
      company: "Devout Growth Media (DG Digital)",
      period: "Dec 2024 – Present",
      points: [
        "Developing and maintaining production-level mobile applications for Android & iOS.",
        "Leading end-to-end app development from design to deployment.",
        "Building scalable, high-performance cross-platform apps.",
        "Ensuring privacy-first architecture and compliance with platform policies."
      ]
    },
    {
      role: "Full Stack Developer",
      company: "Jouls Ecotech",
      period: "Dec 2023 – Aug 2024",
      points: [
        "Built and maintained full-stack applications (frontend + backend).",
        "Led React Native mobile app development.",
        "Improved performance and scalability across platforms.",
        "Followed best practices for clean, maintainable code."
      ]
    }
  ];

  const projects = [
    { name: "WENS Force", tech: "React Native, Firebase", desc: "Workforce management solution." },
    { name: "BookByBobis", tech: "React Native, Node.js", desc: "Event discovery and booking platform." },
    { name: "Bobis Entry", tech: "React Native, APIs", desc: "Access control system for organizers." }
  ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="resume-section" className="resume-outer-section">
      <div className="container">
        {/* Web Only Controls */}
        <div className="no-print web-resume-controls">
          <h2 className="section-title">Dynamic Resume</h2>
          <p className="section-subtitle">
            Professional resume optimized for high-quality standard A4 PDF export.
          </p>
          <div className="control-btn-wrapper">
            <button onClick={handlePrint} className="btn-primary">
              Export to PDF <Printer size={18} />
            </button>
          </div>
        </div>

        {/* The Actual Resume */}
        <div id="resume-printable-content" className="resume-printable-content">
          <div className="resume-document">
            {/* Header */}
            <header className="resume-header">
              <div className="header-main">
                <h1 className="name">Nirbhay Verma</h1>
                <h2 className="title">React Native Developer</h2>
              </div>
              <div className="contact-grid">
                <ContactItem icon={<Mail size={14} />} text="nirbhayverma10@gmail.com" />
                <ContactItem icon={<Phone size={14} />} text="+91 8787280055" />
                <ContactItem icon={<Globe size={14} />} text="nirbhay.dev" />
                <ContactItem icon={<MapPin size={14} />} text="India" />
              </div>
            </header>

            <div className="resume-content-layout">
              {/* Left Column */}
              <main className="main-col">
                <ResumeSection title="Experience">
                  {experience.map((exp, i) => (
                    <div key={i} className="exp-item">
                      <div className="exp-info">
                        <h4 className="role">{exp.role}</h4>
                        <span className="period">{exp.period}</span>
                      </div>
                      <p className="company">{exp.company}</p>
                      <ul className="points">
                        {exp.points.map((p, idx) => (
                          <li key={idx}>{p}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </ResumeSection>

                <ResumeSection title="Key Projects">
                  {projects.map((pro, i) => (
                    <div key={i} className="proj-item">
                      <h4 className="proj-name">
                        {pro.name} <span className="proj-tech">| {pro.tech}</span>
                      </h4>
                      <p className="proj-desc">{pro.desc}</p>
                    </div>
                  ))}
                </ResumeSection>
              </main>

              {/* Right Column */}
              <aside className="side-col">
                <ResumeSection title="Technical Expertise">
                  <div className="skills-wrap">
                    {["React Native", "Javascript", "Redux", "Node.js", "Express", "MongoDB", "Firebase", "Rest APIs", "C++"].map(s => (
                      <span key={s} className="skill-badge">{s}</span>
                    ))}
                  </div>
                </ResumeSection>

                <ResumeSection title="Education">
                  <div className="edu-box">
                    <h4 className="degree">B.Tech (IT)</h4>
                    <p className="org">Dr. RML Awadh University</p>
                    <p className="meta">2023 | 77%</p>
                  </div>
                  <div className="edu-box">
                    <h4 className="degree">Diploma (CSE)</h4>
                    <p className="org">MP Polytechnic</p>
                    <p className="meta">2017 | 73%</p>
                  </div>
                </ResumeSection>

                <ResumeSection title="Certifications">
                  <ul className="cert-list">
                    <li>Web Development</li>
                    <li>Python Programming</li>
                    <li>Software Testing</li>
                  </ul>
                </ResumeSection>
              </aside>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        /* WEB ONLY */
        .resume-outer-section { padding: 6rem 0; background: var(--bg-secondary); }
        .web-resume-controls { text-align: center; margin-bottom: 4rem; }
        .section-subtitle { color: var(--text-secondary); margin-bottom: 2rem; }
        .control-btn-wrapper { display: flex; gap: 1rem; justify-content: center; }

        .resume-document {
          background: white;
          color: #1a202c;
          padding: 3rem;
          border-radius: 0.5rem;
          max-width: 850px;
          margin: 0 auto;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
          font-family: 'Inter', sans-serif;
          line-height: 1.5;
        }

        .resume-header { border-bottom: 2px solid #edf2f7; padding-bottom: 2rem; margin-bottom: 2rem; }
        .resume-header .name { font-size: 2.5rem; font-weight: 800; color: #1a202c; margin: 0; line-height: 1.2; }
        .resume-header .title { color: #0284c7; font-size: 1.25rem; font-weight: 600; margin-top: 0.5rem; }
        .contact-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.75rem; margin-top: 1.5rem; }
        
        .resume-content-layout { display: grid; grid-template-columns: 1.8fr 1fr; gap: 3rem; }
        .main-col h2, .side-col h2 { 
          font-size: 0.9rem; 
          font-weight: 800; 
          text-transform: uppercase; 
          letter-spacing: 0.05em; 
          border-bottom: 2px solid #f7fafc; 
          padding-bottom: 0.5rem; 
          margin-bottom: 1.25rem; 
          color: #2d3748;
        }

        .exp-item { margin-bottom: 1.5rem; }
        .exp-info { display: flex; justify-content: space-between; align-items: baseline; }
        .exp-info .role { font-weight: 700; font-size: 1.1rem; color: #1a202c; margin: 0; }
        .exp-info .period { font-size: 0.85rem; color: #718096; }
        .company { color: #0284c7; font-weight: 600; font-size: 0.9rem; margin: 0.25rem 0 0.75rem 0; }
        .points { padding-left: 1.25rem; font-size: 0.9rem; color: #4a5568; list-style-type: disc; }
        .points li { margin-bottom: 0.35rem; }

        .proj-item { margin-bottom: 1.25rem; }
        .proj-name { font-size: 1rem; font-weight: 700; color: #1a202c; margin: 0 0 0.25rem 0; }
        .proj-tech { font-weight: 400; font-size: 0.85rem; color: #718096; }
        .proj-desc { font-size: 0.9rem; color: #4a5568; margin: 0; }

        .side-col { background: #f8fafc; padding: 1.5rem; border-radius: 0.5rem; }
        .skills-wrap { display: flex; flex-wrap: wrap; gap: 0.5rem; }
        .skill-badge { font-size: 0.75rem; padding: 0.25rem 0.6rem; background: white; border: 1px solid #e2e8f0; border-radius: 0.25rem; font-weight: 600; color: #2d3748; }
        .edu-box { margin-bottom: 1.5rem; }
        .edu-box .degree { font-size: 0.95rem; font-weight: 700; color: #1a202c; margin: 0; }
        .edu-box .org { font-size: 0.9rem; color: #4a5568; margin: 0; }
        .edu-box .meta { font-size: 0.8rem; color: #718096; margin: 0; }
        .cert-list { padding-left: 1rem; font-size: 0.85rem; color: #4a5568; list-style-type: circle; }

        @media (max-width: 768px) {
          .resume-document { padding: 1.5rem; border-radius: 0; }
          .resume-content-layout { grid-template-columns: 1fr; gap: 2rem; }
          .side-col { padding: 1.5rem 0; background: transparent; }
          .exp-info { flex-direction: column; gap: 0.25rem; }
          .contact-grid { grid-template-columns: 1fr; }
        }

        /* --- FINAL PRINT FIX --- */
        @media print {
          /* Hide standard web UI */
          body * { visibility: hidden !important; }
          nav, footer, .back-to-top, .no-print, .web-resume-controls { display: none !important; }
          
          /* Show ONLY the printable content */
          #resume-printable-content, #resume-printable-content * { 
            visibility: visible !important; 
          }

          /* Reset positioning to avoid doubling/overlap */
          #resume-printable-content {
            position: absolute !important;
            left: 0 !important;
            right: 0 !important;
            top: 0 !important;
            width: 100% !important;
            height: auto !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          .resume-document {
             box-shadow: none !important;
             margin: 0 !important;
             width: 100% !important;
             max-width: 100% !important;
             padding: 1.5cm !important;
             background: white !important;
             color: black !important;
             border: none !important;
             border-radius: 0 !important;
          }

          /* Force high contrast for printing */
          .resume-header .title, .company { 
            color: #0284c7 !important; 
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          
          /* Maintain Layout */
          .resume-content-layout {
            display: grid !important;
            grid-template-columns: 1.8fr 1fr !important;
            gap: 1.5cm !important;
          }

          /* Cleanup animations */
          * {
            animation: none !important;
            transition: none !important;
            transform: none !important;
            opacity: 1 !important;
          }

          @page { margin: 1cm; size: A4; }
        }
      `}</style>
    </section>
  );
};

const ContactItem = ({ icon, text }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#4a5568', fontSize: '0.9rem' }}>
    <span style={{ color: '#0284c7' }}>{icon}</span>
    {text}
  </div>
);

const ResumeSection = ({ title, children }) => (
  <div style={{ marginBottom: '2.5rem' }}>
    <h2>{title}</h2>
    {children}
  </div>
);

export default Resume;
