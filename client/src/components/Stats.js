import React from "react";
import { motion } from "framer-motion";

const Stats = () => {
  const stats = [
    { label: "Years Experience", value: "2+" },
    { label: "Live Apps", value: "5+" },
    { label: "Projects Completed", value: "15+" },
    { label: "Client Satisfaction", value: "100%" }
  ];

  return (
    <div className="container" style={{ margin: '4rem auto' }}>
      <div className="glass-card" style={{ padding: '3rem', background: 'linear-gradient(135deg, rgba(56,189,248,0.05), rgba(192,132,252,0.05))' }}>
        <div className="grid grid-4" style={{ textAlign: 'center' }}>
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <h2 className="text-gradient" style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>{stat.value}</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .grid-4 { grid-template-columns: repeat(2, 1fr) !important; gap: 2rem; }
          .grid-4 h2 { font-size: 2.2rem !important; }
        }
        @media (max-width: 480px) {
          .grid-4 { grid-template-columns: 1fr !important; gap: 1.5rem; }
          .container { margin: 2rem auto !important; }
        }
      `}</style>
    </div>
  );
};

export default Stats;
