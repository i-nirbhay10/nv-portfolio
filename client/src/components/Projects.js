import React from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, Play, Apple } from "lucide-react";

const Projects = ({ proname, gitlink, discrip, linkedinlink, appleLink, role }) => {
  const isPlayStore = linkedinlink && linkedinlink.includes("play.google.com");

  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="glass-card"
      style={{
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        transition: 'var(--transition)'
      }}
    >
      <div style={{ 
        height: '160px', 
        background: 'linear-gradient(135deg, var(--bg-accent), var(--bg-secondary))',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        borderBottom: '1px solid var(--glass-border)'
      }}>
        <h3 className="text-gradient" style={{ fontSize: '1.5rem', textAlign: 'center', padding: '0.5rem 1rem', marginBottom: '0.25rem' }}>{proname}</h3>
        {role && <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{role}</span>}
      </div>
      
      <div style={{ padding: '2rem', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.95rem', flexGrow: 1, lineHeight: '1.6' }}>
          {discrip}
        </p>
        
        <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto', flexWrap: 'wrap' }}>
          {gitlink && (
            <a 
              href={gitlink} 
              target="_blank" 
              rel="noreferrer" 
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
                background: 'rgba(255,255,255,0.05)',
                padding: '0.6rem 1.2rem',
                borderRadius: '0.75rem',
                border: '1px solid rgba(255,255,255,0.1)'
              }}
            >
              <Github size={16} /> Code
            </a>
          )}
          {linkedinlink && (
            <a 
              href={linkedinlink} 
              target="_blank" 
              rel="noreferrer"
              style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: 'var(--primary)',
                  background: 'rgba(56,189,248,0.1)',
                  padding: '0.6rem 1.2rem',
                  borderRadius: '0.75rem'
              }}
            >
              {isPlayStore ? <Play size={16} fill="currentColor" /> : <ExternalLink size={16} />}
              {isPlayStore ? "Play Store" : "Live Demo"}
            </a>
          )}
          {appleLink && (
            <a 
              href={appleLink} 
              target="_blank" 
              rel="noreferrer"
              style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: '#fff',
                  background: 'rgba(255,255,255,0.1)',
                  padding: '0.6rem 1.2rem',
                  borderRadius: '0.75rem',
                  border: '1px solid rgba(255,255,255,0.1)'
              }}
            >
              <Apple size={16} fill="currentColor" />
              App Store
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Projects;
