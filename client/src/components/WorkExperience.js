import React from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, CheckCircle2, Building2 } from "lucide-react";

const WorkExperience = () => {
  const experiences = [
    {
      role: "React Native Developer",
      company: "Devout Growth Media (DG Digital)",
      period: "Dec 2024 – Present",
      location: "On-site/Remote",
      type: "Full-time",
      description: "Leading the development of high-impact, production-ready mobile applications reaching real users across platforms.",
      points: [
        "Developing and maintaining production-level mobile applications for Android & iOS using React Native.",
        "Leading end-to-end app development cycles, from initial wireframing to App Store/Play Store deployment.",
        "Architecting scalable, high-performance cross-platform solutions with a focus on smooth user interactions.",
        "Ensuring privacy-first architecture and strict compliance with the latest platform security policies.",
        "Managing real-time data sync and complex API integrations for multiple live applications."
      ],
      current: true
    },
    {
      role: "Full Stack Developer",
      company: "Jouls Ecotech",
      period: "Dec 2023 – Aug 2024",
      location: "Remote/Hybrid",
      type: "Full-time",
      description: "Contributed to the full software development lifecycle, bridging the gap between mobile frontends and scalable backends.",
      points: [
        "Built and maintained comprehensive full-stack applications using the MERN stack.",
        "Led React Native mobile app development, focusing on performance optimization and native-like experiences.",
        "Improved system scalability by refactoring legacy backend services and optimizing database queries.",
        "Collaborated with cross-functional teams to deliver clean, maintainable, and well-documented code."
      ],
      current: false
    }
  ];

  return (
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h2 className="section-title">Professional Journey</h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '1rem auto 0' }}>
          My career path as a developer, focused on building robust mobile and web solutions.
        </p>
      </div>
      
      <div className="timeline-container" style={{ position: 'relative', maxWidth: '900px', margin: '0 auto', paddingLeft: '2rem' }}>
        {/* Timeline Line */}
        <div style={{ 
          position: 'absolute', 
          left: '0', 
          top: '0', 
          bottom: '0', 
          width: '2px', 
          background: 'linear-gradient(to bottom, var(--primary), var(--accent), transparent)',
          opacity: 0.3
        }}></div>

        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            style={{ position: 'relative', marginBottom: '4rem' }}
          >
            {/* Timeline Dot */}
            <div style={{ 
              position: 'absolute', 
              left: '-2rem', 
              top: '0.5rem', 
              width: '12px', 
              height: '12px', 
              borderRadius: '50%', 
              background: exp.current ? 'var(--primary)' : 'var(--bg-accent)',
              border: `2px solid ${exp.current ? 'var(--primary)' : 'var(--text-muted)'}`,
              boxShadow: exp.current ? '0 0 10px var(--primary-glow)' : 'none',
              transform: 'translateX(-50%)',
              zIndex: 2
            }}></div>

            <div className="experience-card glass-card" style={{ padding: '2.5rem', borderLeft: exp.current ? '4px solid var(--primary)' : '1px solid var(--glass-border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ flex: '1 1 300px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                    <h3 style={{ fontSize: '1.5rem', margin: 0 }}>{exp.role}</h3>
                    {exp.current && (
                      <span style={{ 
                        fontSize: '0.7rem', 
                        padding: '0.2rem 0.6rem', 
                        background: 'rgba(56, 189, 248, 0.1)', 
                        color: 'var(--primary)', 
                        borderRadius: '1rem', 
                        fontWeight: 700,
                        textTransform: 'uppercase'
                      }}>Current</span>
                    )}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontWeight: 600 }}>
                    <Building2 size={16} />
                    <span>{exp.company}</span>
                    <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>• {exp.type}</span>
                  </div>
                </div>

                <div className="experience-meta" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    <Calendar size={14} /> <span>{exp.period}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <MapPin size={14} /> <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              <p style={{ color: 'var(--text-primary)', marginBottom: '1.5rem', fontSize: '1rem', fontWeight: 500, fontStyle: 'italic', opacity: 0.9 }}>
                {exp.description}
              </p>

              <div style={{ display: 'grid', gap: '0.75rem' }}>
                {exp.points.map((point, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <CheckCircle2 size={18} className="text-secondary" style={{ marginTop: '0.2rem', flexShrink: 0 }} />
                    <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5' }}>
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <style>{`
        @media (max-width: 640px) {
          .timeline-container { padding-left: 1rem !important; }
          .experience-card { padding: 1.5rem !important; }
          .experience-card h3 { font-size: 1.25rem !important; }
          .experience-meta { margin-top: 0.5rem; }
        }
      `}</style>
    </div>
  );
};

export default WorkExperience;
