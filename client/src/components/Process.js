import React from "react";
import { motion } from "framer-motion";
import { Search, PenTool, Code, Rocket } from "lucide-react";

const Process = () => {
  const steps = [
    {
      title: "Discovery",
      desc: "Understanding the product vision, target audience, and core business objectives.",
      icon: <Search className="text-primary" />
    },
    {
      title: "Design",
      desc: "Creating wireframes and high-fidelity UI designs with a focus on user experience.",
      icon: <PenTool className="text-secondary" />
    },
    {
      title: "Development",
      desc: "Writing clean, scalable code for Android & iOS using React Native and MERN.",
      icon: <Code className="text-accent" />
    },
    {
      title: "Deployment",
      desc: "Rigorous testing followed by successful deployment to App Store and Play Store.",
      icon: <Rocket className="text-primary" />
    }
  ];

  return (
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h2 className="section-title">Development Process</h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '1rem auto 0' }}>
          My proven 4-step workflow to transform ideas into high-performance digital products.
        </p>
      </div>

      <div className="grid grid-4" style={{ gap: '1.5rem' }}>
        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card"
            style={{ padding: '2rem', textAlign: 'center', position: 'relative' }}
          >
            <div style={{ 
              width: '50px', 
              height: '50px', 
              borderRadius: '50%', 
              background: 'rgba(255,255,255,0.05)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              margin: '0 auto 1.5rem',
              border: '1px solid rgba(255,255,255,0.1)'
            }}>
              {step.icon}
            </div>
            <h4 style={{ marginBottom: '0.75rem' }}>{step.title}</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>{step.desc}</p>
            
            {i < steps.length - 1 && (
               <div className="md-flex" style={{ position: 'absolute', top: '2.5rem', right: '-1rem', width: '2rem', height: '2px', background: 'rgba(255,255,255,0.1)', zIndex: -1, display: 'none' }}></div>
            )}
          </motion.div>
        ))}
      </div>
      <style>{`
        @media (max-width: 992px) {
          .grid-4 { grid-template-columns: repeat(2, 1fr) !important; gap: 1.5rem !important; }
        }
        @media (max-width: 640px) {
          .grid-4 { grid-template-columns: 1fr !important; gap: 1rem !important; }
          .glass-card { padding: 1.5rem !important; }
        }
      `}</style>
    </div>
  );
};

export default Process;
