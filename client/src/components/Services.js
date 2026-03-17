import React from "react";
import { motion } from "framer-motion";
import { Smartphone,Globe, Palette, Database } from "lucide-react";

const Services = () => {
  const services = [
    {
      title: "Mobile App Development",
      description: "Building cross-platform Android & iOS apps using React Native with native performance and smooth animations.",
      icon: <Smartphone className="text-primary" size={32} />,
      features: ["React Native (Expo/CLI)", "Native Modules", "App Store/Play Store Deployment"]
    },
    {
      title: "Full-Stack Web Apps",
      description: "Developing responsive and scalable web applications using the MERN stack with modern frontend practices.",
      icon: <Globe className="text-secondary" size={32} />,
      features: ["React.js & Next.js", "Node & Express", "SEO Optimization"]
    },
    {
      title: "UI/UX & Prototyping",
      description: "Designing intuitive user interfaces and seamless user experiences focused on conversion and retention.",
      icon: <Palette className="text-accent" size={32} />,
      features: ["Clean Aesthetics", "Responsive Design", "Micro-interactions"]
    },
    {
      title: "Backend & API Design",
      description: "Architecting robust backend systems and RESTful APIs to power complex mobile and web ecosystems.",
      icon: <Database className="text-primary" size={32} />,
      features: ["Scalable DB Schema", "JWT Auth", "Third-party Integrations"]
    }
  ];

  return (
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h2 className="section-title">Specializations</h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '1rem auto 0' }}>
          Providing comprehensive digital solutions ranging from high-performance mobile apps to scalable web ecosystems.
        </p>
      </div>

      <div className="grid grid-2" style={{ gap: '2rem' }}>
        {services.map((service, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -5 }}
            className="services-card glass-card"
            style={{ padding: '2.5rem', transition: 'var(--transition)' }}
          >
            <div style={{ 
              width: '60px', 
              height: '60px', 
              borderRadius: '1rem', 
              background: 'rgba(255,255,255,0.05)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              marginBottom: '1.5rem',
              border: '1px solid rgba(255,255,255,0.1)'
            }}>
              {service.icon}
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{service.title}</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
              {service.description}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {service.features.map((feature, idx) => (
                <span 
                  key={idx} 
                  style={{ 
                    fontSize: '0.75rem', 
                    padding: '0.3rem 0.8rem', 
                    background: 'rgba(255,255,255,0.03)', 
                    color: 'var(--text-muted)', 
                    borderRadius: '2rem',
                    border: '1px solid rgba(255,255,255,0.05)'
                  }}
                >
                  {feature}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
      <style>{`
        @media (max-width: 640px) {
          .services-card { padding: 1.5rem !important; }
          .services-card h3 { font-size: 1.25rem !important; }
        }
      `}</style>
    </div>
  );
};

export default Services;
