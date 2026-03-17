import React from "react";
import { motion } from "framer-motion";

const Skill = () => {
  const categories = [
    {
      title: "Mobile Development",
      skills: ["React Native (Expo & CLI)"]
    },
    {
      title: "Frontend",
      skills: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Redux"]
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express.js", "REST APIs", "JWT Authentication"]
    },
    {
      title: "Database",
      skills: ["MongoDB", "Firebase", "MySQL"]
    },
    {
      title: "Tools & Technologies",
      skills: ["Git", "GitHub", "Netlify", "Render", "Google Authentication"]
    },
    {
      title: "Programming Languages",
      skills: ["C", "C++", "Python"]
    }
  ];

  const topSkills = [
    { name: "React Native", progress: 95, color: "var(--primary)" },
    { name: "React.js", progress: 90, color: "var(--secondary)" },
    { name: "Node.js", progress: 85, color: "var(--accent)" },
    { name: "JavaScript", progress: 90, color: "#f7df1e" },
  ];

  return (
    <div className="container">
      <h2 className="section-title">Technical Skills</h2>
      
      <div className="grid grid-2" style={{ gap: '2rem', marginBottom: '4rem' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card"
          style={{ padding: '2.5rem' }}
        >
          <h3 style={{ marginBottom: '2rem' }}>Proficiency</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {topSkills.map((skill, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span style={{ fontWeight: 600 }}>{skill.name}</span>
                  <span style={{ color: 'var(--text-muted)' }}>{skill.progress}%</span>
                </div>
                <div style={{ height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 }}
                    style={{ height: '100%', background: skill.color, boxShadow: `0 0 10px ${skill.color}44` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid-mobile-1" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {categories.slice(0, 3).map((cat, i) => (
            <SkillCategory key={i} title={cat.title} skills={cat.skills} />
          ))}
        </div>
      </div>

      <div className="grid grid-3" style={{ gap: '2rem' }}>
        {categories.slice(3).map((cat, i) => (
          <SkillCategory key={i} title={cat.title} skills={cat.skills} />
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .section-title { margin-bottom: 2rem; }
          .grid-mobile-1 { gap: 1.5rem !important; }
        }
      `}</style>
    </div>
  );
};

const SkillCategory = ({ title, skills }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
  >
    <h4 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>{title}</h4>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
      {skills.map((skill, i) => (
        <span
          key={i}
          style={{
            padding: '0.5rem 1rem',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '2rem',
            fontSize: '0.85rem',
            color: 'var(--text-secondary)'
          }}
        >
          {skill}
        </span>
      ))}
    </div>
  </motion.div>
);

export default Skill;
