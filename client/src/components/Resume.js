import React, { useRef, useState, useEffect } from "react";
import { Printer, Mail, Phone, MapPin, Globe } from "lucide-react";

const RESUME_PRINT_STYLES = `
  @page {
    size: A4 portrait;
    margin: 12mm 14mm;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html, body {
    background: #ffffff !important;
    color: #0f172a !important;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    font-size: 10.5pt;
    line-height: 1.45;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }

  .resume-document {
    width: 100%;
    max-width: 100%;
    margin: 0;
    padding: 0;
    background: #ffffff;
    color: #0f172a;
    box-shadow: none;
    border-radius: 0;
  }

  .resume-header {
    border-bottom: 1.5pt solid #e2e8f0;
    padding-bottom: 10pt;
    margin-bottom: 12pt;
  }

  .resume-header .name {
    font-size: 22pt;
    font-weight: 800;
    color: #0f172a;
    line-height: 1.15;
    letter-spacing: -0.02em;
  }

  .resume-header .title {
    color: #0f766e !important;
    font-size: 10.5pt;
    font-weight: 600;
    margin-top: 3pt;
  }

  .contact-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 4pt 14pt;
    margin-top: 8pt;
  }

  .contact-item {
    display: flex;
    align-items: center;
    gap: 5pt;
    color: #475569;
    font-size: 8.8pt;
  }

  .contact-item-icon {
    color: #0f766e !important;
    display: inline-flex;
    flex-shrink: 0;
  }

  .contact-item-icon svg {
    width: 11pt;
    height: 11pt;
  }

  .resume-sec {
    margin-bottom: 12pt;
  }

  .resume-sec:last-child {
    margin-bottom: 0;
  }

  .resume-sec h3 {
    font-size: 9pt;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #0f766e !important;
    border-bottom: 1pt solid #e2e8f0;
    padding-bottom: 3pt;
    margin-bottom: 7pt;
    break-after: avoid;
    page-break-after: avoid;
  }

  .summary-text {
    font-size: 9.4pt;
    color: #334155;
    line-height: 1.5;
  }

  .skills-list {
    display: flex;
    flex-direction: column;
    gap: 3pt;
  }

  .skill-row {
    font-size: 9.2pt;
    color: #334155;
    line-height: 1.45;
  }

  .skill-row strong {
    color: #0f172a;
    font-weight: 700;
  }

  .exp-item {
    margin-bottom: 10pt;
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .exp-item:last-child {
    margin-bottom: 0;
  }

  .exp-info {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 10pt;
  }

  .exp-info .company-heading {
    font-weight: 700;
    font-size: 10.2pt;
    color: #0f172a;
  }

  .exp-info .period {
    font-size: 8.8pt;
    color: #64748b;
    font-weight: 500;
    white-space: nowrap;
  }

  .exp-subinfo {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin: 1.5pt 0 4pt 0;
  }

  .role-sub {
    color: #0f766e !important;
    font-weight: 600;
    font-style: italic;
    font-size: 9.2pt;
  }

  .location-sub {
    color: #64748b;
    font-size: 8.6pt;
  }

  .points {
    padding-left: 14pt;
    font-size: 9.1pt;
    color: #334155;
    list-style-type: disc;
  }

  .points li {
    margin-bottom: 2.5pt;
    line-height: 1.45;
  }

  .proj-item {
    margin-bottom: 9pt;
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .proj-item:last-child {
    margin-bottom: 0;
  }

  .proj-name {
    font-size: 9.8pt;
    font-weight: 700;
    color: #0f172a;
  }

  .proj-subtitle {
    font-size: 8.8pt;
    font-style: italic;
    color: #0f766e !important;
    margin: 1pt 0 3.5pt 0;
  }

  .resume-bottom-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18pt;
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .edu-box {
    margin-bottom: 7pt;
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .edu-box:last-child {
    margin-bottom: 0;
  }

  .edu-box .degree {
    font-size: 9.3pt;
    font-weight: 700;
    color: #0f172a;
  }

  .edu-box .org {
    font-size: 8.9pt;
    color: #334155;
    margin: 1pt 0;
  }

  .edu-box .meta {
    font-size: 8.3pt;
    color: #64748b;
  }
`;

/**
 * RESUME COMPONENT
 * Uses an isolated hidden iframe print pipeline for crisp A4 PDF export
 * with zero blank pages, plus clean @media print fallback for Ctrl+P.
 */
const Resume = () => {
  const resumeRef = useRef(null);
  const [isExporting, setIsExporting] = useState(false);

  const summary =
    "Software Engineer with 3 years of experience designing and shipping production web, mobile, and desktop applications across full-stack, backend, and AI-enabled systems. Proficient across JavaScript/TypeScript, Java, Kotlin, SQL, modern frontend/mobile frameworks, REST APIs, and real-time architectures. Integrates third-party services including payment gateways, Google Maps, Firebase, and LLM-based AI capabilities, manages relational and document databases, and owns products from debugging through Google Play Store and Apple App Store release.";

  const skillGroups = [
    {
      label: "Languages",
      items: "JavaScript (ES6+), TypeScript, Java, Kotlin, SQL",
    },
    {
      label: "Frontend",
      items: "React.js, Next.js, React Native, React Navigation, HTML5, CSS3, Tailwind CSS",
    },
    {
      label: "Backend",
      items: "Node.js, Express.js, REST APIs, Socket.IO, Prisma ORM, JWT, OAuth",
    },
    {
      label: "Databases",
      items: "MongoDB, PostgreSQL, MySQL, Firestore, Supabase",
    },
    {
      label: "Cloud & Services",
      items: "Firebase (Authentication, Cloud Messaging), Payment Gateway Integration, Google Maps",
    },
    {
      label: "AI / ML",
      items: "LLM Integration, Conversational AI, Natural Language Processing (NLP), Prompt Engineering, AI-Based Recommendation Systems",
    },
    {
      label: "Tools",
      items: "Git, GitHub, CI/CD, Postman, Android Studio, Xcode, Google Play Store, Apple App Store",
    },
  ];

  const experience = [
    {
      role: "Software Engineer",
      company: "Devout Growth Media Pvt. Ltd.",
      period: "Dec 2024 – Present",
      location: "Bangalore, India",
      points: [
        "Develop and deploy production-grade web and mobile applications using React, React Native, Node.js and REST APIs.",
        "Design and integrate backend services, authentication systems, session management and third-party APIs for production use.",
        "Implement secure authentication, payment integrations, push notifications, QR-based workflows and real-time features.",
        "Diagnose and resolve production issues across application, API, authentication and deployment layers.",
        "Improve stability, performance and maintainability through architecture optimisation, debugging, testing and code-quality practices.",
      ],
    },
    {
      role: "Software Engineer",
      company: "Jouls Ecotech",
      period: "Dec 2023 – Nov 2024",
      location: "Jaipur, India",
      points: [
        "Designed and built an EV charging platform for home and public charging workflows.",
        "Developed application and backend workflows for charging sessions, station management, pricing and billing.",
        "Implemented secure authentication, payment integrations, push notifications and QR-based workflows.",
        "Integrated Google Maps for charging-station discovery and navigation.",
        "Delivered production functionality across frontend, backend, database and third-party service integrations.",
      ],
    },
  ];

  const projects = [
    {
      name: "Instagram Analytics Studio — SaaS Product",
      subtitle: "Founder & Full-Stack Developer",
      points: [
        "Founded and developing a SaaS product for Instagram profile analytics and public data extraction.",
        "Architected a hybrid system pairing a local scraping engine with cloud-hosted SaaS services.",
        "Building data collection and processing workflows to improve the accuracy and consistency of Instagram metrics.",
        "Building a desktop application with Electron and Next.js, backed by Node.js and Express.js services.",
      ],
    },
    {
      name: "Saultee",
      subtitle: "Multi-service business super app",
      points: [
        "Spearheading development of a multi-service business super app.",
        "Defining scalable system architecture and technical direction.",
        "Planning features, overseeing backend design and coordinating cross-functional teams.",
      ],
    },
    {
      name: "Jouls Connect",
      subtitle: "EV charging and station management application",
      points: [
        "Spearheaded an EV charging application supporting both Home Charging and Out-of-Home Charging modes.",
        "Implemented QR code-based charging initiation with automated charging session management.",
        "Developed flexible pricing and billing based on charging duration or energy consumption (kWh).",
        "Integrated the PhonePe payment gateway for secure, seamless digital payments and transaction processing.",
        "Integrated Google Maps so users can locate nearby charging stations and navigate efficiently.",
      ],
    },
    {
      name: "BookByBobis",
      subtitle: "Event Booking App (Android and iOS)",
      points: [
        "Built a modern event discovery and ticket-booking platform with real-time event management.",
        "Integrated SabPaisa payment gateway for secure online transactions.",
        "Implemented OTP-based authentication and resolved Android-specific production issues.",
        "Designed a scalable backend with role-based access control for users, admins and super admins.",
        "Deployed and maintained the application on both the Google Play Store and Apple App Store.",
      ],
    },
  ];

  const education = [
    {
      degree: "B.Tech in Information Technology",
      org: "Dr. RML Awadh University, Faizabad",
      period: "2019 – 2023",
    },
    {
      degree: "Diploma in Computer Science and Engineering",
      org: "Maharana Pratap Polytechnic, Gorakhpur",
      period: "2017 – 2020",
    },
  ];

  const achievements = [
    "Published and maintained multiple production applications on the Google Play Store and Apple App Store.",
    "Delivered secure authentication, payment gateway, QR scanning and real-time tracking solutions.",
    "Built scalable web, mobile, and backend systems serving real-world business operations.",
  ];

  const handlePrint = () => {
    if (!resumeRef.current || isExporting) return;

    setIsExporting(true);
    const originalTitle = document.title;
    const pdfFilename = "Nirbhay_Verma_Resume";

    // Remove any leftover print frame from a previous export
    const existingFrame = document.getElementById("resume-print-iframe");
    if (existingFrame) {
      existingFrame.remove();
    }

    const iframe = document.createElement("iframe");
    iframe.id = "resume-print-iframe";
    iframe.setAttribute("aria-hidden", "true");
    iframe.style.position = "fixed";
    iframe.style.left = "-9999px";
    iframe.style.top = "0";
    iframe.style.width = "210mm";
    iframe.style.height = "297mm";
    iframe.style.border = "0";
    iframe.style.opacity = "0";
    iframe.style.pointerEvents = "none";
    document.body.appendChild(iframe);

    const iframeWin = iframe.contentWindow;
    const iframeDoc = iframe.contentDocument || (iframeWin && iframeWin.document);

    if (!iframeWin || !iframeDoc) {
      iframe.remove();
      setIsExporting(false);
      document.title = pdfFilename;
      window.print();
      document.title = originalTitle;
      return;
    }

    const resumeMarkup = resumeRef.current.innerHTML;
    iframeDoc.open();
    iframeDoc.write(`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>${pdfFilename}</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
    <style>${RESUME_PRINT_STYLES}</style>
  </head>
  <body>${resumeMarkup}</body>
</html>`);
    iframeDoc.close();

    let cleanedUp = false;
    let handleWindowFocus = null;
    const cleanup = () => {
      if (cleanedUp) return;
      cleanedUp = true;
      if (handleWindowFocus) {
        window.removeEventListener("focus", handleWindowFocus);
      }
      document.title = originalTitle;
      setIsExporting(false);
      setTimeout(() => {
        if (iframe.parentNode) {
          iframe.parentNode.removeChild(iframe);
        }
      }, 300);
    };

    handleWindowFocus = () => {
      // Fires once the browser print preview modal closes and focus returns
      setTimeout(cleanup, 300);
    };

    const triggerPrint = () => {
      try {
        document.title = pdfFilename;
        iframeWin.addEventListener("afterprint", cleanup, { once: true });
        iframeWin.focus();
        iframeWin.print();
        // In browsers where print() blocks until dialog closes, clean up right after;
        // in non-blocking browsers, window focus after closing the dialog triggers cleanup.
        window.addEventListener("focus", handleWindowFocus, { once: true });
        setTimeout(() => {
          if (document.hasFocus()) {
            cleanup();
          }
        }, 500);
      } catch (err) {
        cleanup();
      }
    };

    let printed = false;
    const printOnce = () => {
      if (printed) return;
      printed = true;
      triggerPrint();
    };

    // Wait briefly for web fonts to settle before opening the print/PDF dialog
    const fontWait =
      iframeDoc.fonts && iframeDoc.fonts.ready
        ? Promise.race([
            iframeDoc.fonts.ready,
            new Promise((resolve) => setTimeout(resolve, 600)),
          ])
        : new Promise((resolve) => setTimeout(resolve, 250));

    fontWait.then(() => {
      requestAnimationFrame(() => {
        setTimeout(printOnce, 50);
      });
    });
  };

  useEffect(() => {
    const onExternalExport = () => handlePrint();
    window.addEventListener("export-resume-pdf", onExternalExport);
    return () => window.removeEventListener("export-resume-pdf", onExternalExport);
  });

  return (
    <section id="resume-section" className="resume-outer-section">
      <div className="container">
        {/* Web Only Controls */}
        <div className="no-print section-header">
          <div>
            <span className="section-index">06 / RESUME</span>
            <h2 className="section-title">
              Curriculum{" "}
              <span className="font-serif-italic" style={{ color: "var(--primary)" }}>
                vitae.
              </span>
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.75rem" }}>
            <p className="section-lead" style={{ textAlign: "right" }}>
              Formatted for clean, crisp A4 PDF export directly from your browser.
            </p>
            <button
              type="button"
              onClick={handlePrint}
              disabled={isExporting}
              className="btn-primary"
              style={{ opacity: isExporting ? 0.75 : 1 }}
            >
              {isExporting ? "Preparing PDF..." : "Export to PDF"} <Printer size={16} />
            </button>
          </div>
        </div>

        {/* The Actual Resume */}
        <div
          ref={resumeRef}
          id="resume-printable-content"
          className="resume-printable-content"
        >
          <div className="resume-document">
            {/* Header */}
            <header className="resume-header">
              <div className="header-main">
                <h1 className="name">Nirbhay Verma</h1>
                <h2 className="title">
                  Software Engineer | Full-Stack Web &amp; Mobile | Backend Systems | AI / LLM
                </h2>
              </div>
              <div className="contact-grid">
                <ContactItem icon={<Phone size={14} />} text="+91 8787280055" />
                <ContactItem icon={<Mail size={14} />} text="nirbhayverma10@gmail.com" />
                <ContactItem
                  icon={<MapPin size={14} />}
                  text="Gorakhpur, Uttar Pradesh, India (273015)"
                />
                <ContactItem
                  icon={<Globe size={14} />}
                  text="github.com/i-nirbhay10 • nirbhay.dev"
                />
              </div>
            </header>

            {/* Professional Summary */}
            <ResumeSection title="Professional Summary">
              <p className="summary-text">{summary}</p>
            </ResumeSection>

            {/* Technical Skills */}
            <ResumeSection title="Technical Skills">
              <div className="skills-list">
                {skillGroups.map((group, idx) => (
                  <p key={idx} className="skill-row">
                    <strong>{group.label}:</strong> {group.items}
                  </p>
                ))}
              </div>
            </ResumeSection>

            {/* Professional Experience */}
            <ResumeSection title="Professional Experience">
              {experience.map((exp, i) => (
                <div key={i} className="exp-item">
                  <div className="exp-info">
                    <h4 className="company-heading">{exp.company}</h4>
                    <span className="period">{exp.period}</span>
                  </div>
                  <div className="exp-subinfo">
                    <span className="role-sub">{exp.role}</span>
                    <span className="location-sub">{exp.location}</span>
                  </div>
                  <ul className="points">
                    {exp.points.map((p, idx) => (
                      <li key={idx}>{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </ResumeSection>

            {/* Projects */}
            <ResumeSection title="Projects">
              {projects.map((pro, i) => (
                <div key={i} className="proj-item">
                  <h4 className="proj-name">{pro.name}</h4>
                  <p className="proj-subtitle">{pro.subtitle}</p>
                  <ul className="points">
                    {pro.points.map((pt, idx) => (
                      <li key={idx}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </ResumeSection>

            {/* Bottom Two-Column: Education & Key Achievements */}
            <div className="resume-bottom-grid">
              <ResumeSection title="Education">
                {education.map((edu, i) => (
                  <div key={i} className="edu-box">
                    <h4 className="degree">{edu.org}</h4>
                    <p className="org">{edu.degree}</p>
                    <p className="meta">{edu.period}</p>
                  </div>
                ))}
              </ResumeSection>

              <ResumeSection title="Key Achievements">
                <ul className="points">
                  {achievements.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </ResumeSection>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        /* WEB ONLY */
        .resume-outer-section { padding: 6rem 0; background: var(--bg-secondary); }

        .resume-document {
          background: #faf9f6;
          color: #1a202c;
          padding: 3rem;
          border-radius: 10px;
          max-width: 880px;
          margin: 0 auto;
          box-shadow: 0 30px 70px -24px rgba(0, 0, 0, 0.75);
          border: 1px solid rgba(244, 241, 234, 0.14);
          font-family: 'Inter', sans-serif;
          line-height: 1.5;
        }

        .resume-header { border-bottom: 2px solid #e2e8f0; padding-bottom: 1.5rem; margin-bottom: 1.75rem; }
        .resume-header .name { font-size: 2.35rem; font-weight: 800; color: #0f172a; margin: 0; line-height: 1.15; }
        .resume-header .title { color: #0f766e; font-size: 1.05rem; font-weight: 600; margin-top: 0.4rem; }
        .contact-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.55rem 1.25rem; margin-top: 1rem; }
        .contact-item { display: flex; align-items: center; gap: 0.5rem; color: #475569; font-size: 0.86rem; }
        .contact-item-icon { color: #0f766e; display: inline-flex; flex-shrink: 0; }

        .resume-sec { margin-bottom: 1.65rem; }
        .resume-sec h3 {
          font-size: 0.88rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          border-bottom: 1.5px solid #e2e8f0;
          padding-bottom: 0.35rem;
          margin-bottom: 0.85rem;
          color: #0f766e;
        }

        .summary-text { font-size: 0.92rem; color: #334155; margin: 0; line-height: 1.6; }

        .skills-list { display: flex; flex-direction: column; gap: 0.35rem; }
        .skill-row { font-size: 0.9rem; color: #334155; margin: 0; line-height: 1.5; }
        .skill-row strong { color: #0f172a; }

        .exp-item { margin-bottom: 1.25rem; }
        .exp-item:last-child { margin-bottom: 0; }
        .exp-info { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; }
        .exp-info .company-heading { font-weight: 700; font-size: 1.02rem; color: #0f172a; margin: 0; }
        .exp-info .period { font-size: 0.85rem; color: #64748b; font-weight: 500; }
        .exp-subinfo { display: flex; justify-content: space-between; align-items: baseline; margin: 0.15rem 0 0.55rem 0; }
        .role-sub { color: #0f766e; font-weight: 600; font-style: italic; font-size: 0.9rem; }
        .location-sub { color: #64748b; font-size: 0.84rem; }

        .points { padding-left: 1.2rem; font-size: 0.88rem; color: #334155; list-style-type: disc; margin: 0; }
        .points li { margin-bottom: 0.3rem; line-height: 1.5; }

        .proj-item { margin-bottom: 1.15rem; }
        .proj-item:last-child { margin-bottom: 0; }
        .proj-name { font-size: 0.98rem; font-weight: 700; color: #0f172a; margin: 0; }
        .proj-subtitle { font-size: 0.86rem; font-style: italic; color: #0f766e; margin: 0.1rem 0 0.45rem 0; }

        .resume-bottom-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
        .edu-box { margin-bottom: 0.9rem; }
        .edu-box:last-child { margin-bottom: 0; }
        .edu-box .degree { font-size: 0.92rem; font-weight: 700; color: #0f172a; margin: 0; }
        .edu-box .org { font-size: 0.88rem; color: #334155; margin: 0.1rem 0; }
        .edu-box .meta { font-size: 0.8rem; color: #64748b; margin: 0; }

        @media (max-width: 768px) {
          .resume-document { padding: 1.5rem; border-radius: 0; }
          .resume-bottom-grid { grid-template-columns: 1fr; gap: 1rem; }
          .exp-info, .exp-subinfo { flex-direction: column; gap: 0.15rem; }
          .contact-grid { grid-template-columns: 1fr; }
        }

        /* --- DIRECT CTRL+P FALLBACK (NO BLANK PAGES) --- */
        @media print {
          html, body {
            background: #ffffff !important;
            color: #0f172a !important;
            overflow: visible !important;
            height: auto !important;
          }

          nav,
          .custom-cursor-element,
          .no-print,
          .web-resume-controls,
          .bg-main > :not(.sections-container),
          .sections-container > :not(#resume-section) {
            display: none !important;
          }

          .bg-main,
          .sections-container,
          .resume-outer-section,
          .resume-outer-section .container,
          #resume-printable-content {
            position: static !important;
            display: block !important;
            background: #ffffff !important;
            margin: 0 !important;
            padding: 0 !important;
            max-width: 100% !important;
            width: 100% !important;
            border-radius: 0 !important;
            box-shadow: none !important;
          }

          .resume-document {
            box-shadow: none !important;
            margin: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            padding: 0 !important;
            background: #ffffff !important;
            color: #0f172a !important;
            border: none !important;
            border-radius: 0 !important;
          }

          .resume-header .title,
          .resume-sec h3,
          .role-sub,
          .proj-subtitle,
          .contact-item-icon {
            color: #0f766e !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          .resume-sec h3 {
            break-after: avoid;
            page-break-after: avoid;
          }

          .exp-item,
          .proj-item,
          .edu-box,
          .resume-bottom-grid {
            break-inside: avoid;
            page-break-inside: avoid;
          }

          * {
            animation: none !important;
            transition: none !important;
            transform: none !important;
            opacity: 1 !important;
          }

          @page {
            margin: 12mm 14mm;
            size: A4 portrait;
          }
        }
      `}</style>
    </section>
  );
};

const ContactItem = ({ icon, text }) => (
  <div className="contact-item">
    <span className="contact-item-icon">{icon}</span>
    <span>{text}</span>
  </div>
);

const ResumeSection = ({ title, children }) => (
  <div className="resume-sec">
    <h3>{title}</h3>
    {children}
  </div>
);

export default Resume;
