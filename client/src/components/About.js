import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award, Code2 } from "lucide-react";

const About = () => {
  const education = [
    {
      degree: "B.Tech in Information Technology",
      school: "Dr. Ram Manohar Lohiya Awadh University",
      year: "2023",
      score: "77%",
    },
    {
      degree: "Diploma in Computer Science & Engineering",
      school: "Maharana Pratap Polytechnic",
      year: "2017",
      score: "73%",
    },
  ];

  const certifications = [
    "Programming in Python - NIELIT",
    "Software Testing - Great Learning",
    "Web Development - Internshala",
    "Communication Skills - TCS",
  ];

  return (
    <div className="container">
      <div className="grid grid-2" style={{ gap: '4rem' }}>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 2rem 0' }}>About Me</h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            I’m a passionate <span style={{color: 'var(--primary)'}}>React Native App Developer</span> specializing in building high-performance, scalable mobile applications for both Android and iOS. Currently working at <strong>Devout Growth Media (DG Digital)</strong>, I develop production-ready apps that deliver real-world impact.
          </p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            With hands-on experience in multiple live applications on the Play Store, I focus on creating seamless user experiences, clean UI designs, and efficient app architectures. I enjoy turning complex ideas into simple, intuitive mobile solutions.
          </p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            Alongside mobile development, I also have a strong foundation in full-stack technologies, enabling me to build and integrate robust backend systems when required.
          </p>
          
          <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Code2 className="text-primary" size={40} />
            <div>
              <h4 style={{ margin: 0 }}>Mobile Specialist</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0 }}>Building the future of mobile experiences.</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
        >
          <div>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <GraduationCap className="text-secondary" /> Education
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {education.map((edu, i) => (
                <div key={i} className="glass-card" style={{ padding: '1.25rem' }}>
                  <h4 style={{ color: 'var(--primary)', marginBottom: '0.25rem' }}>{edu.degree}</h4>
                  <p style={{ margin: 0, fontSize: '0.95rem' }}>{edu.school}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    <span>{edu.year}</span>
                    <span>Result: {edu.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <Award className="text-accent" /> Certifications
            </h3>
            <div className="grid grid-2" style={{ gap: '1rem' }}>
              {certifications.map((cert, i) => (
                <div key={i} className="glass-card" style={{ padding: '0.75rem 1rem', fontSize: '0.85rem', borderLeft: '3px solid var(--accent)' }}>
                  {cert}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
