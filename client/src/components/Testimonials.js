import React from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const Testimonials = () => {
  const reviews = [
    {
      name: "Team Lead @ DG Digital",
      role: "Current Senior",
      content: "Nirbhay's ability to handle complex React Native architectures and deliver on tight deadlines is impressive. A key asset to our mobile development team.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
    },
    {
      name: "Tech Lead @ Jouls",
      role: "Former Manager",
      content: "Highly dedicated developer with a strong grasp of the MERN stack. His work on our mobile platform significantly improved user retention.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka"
    },
    {
      name: "Product Owner",
      role: "Project Partner",
      content: "Excellent communication and technical execution. Nirbhay knows how to transform business requirements into clean, scalable code.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=George"
    }
  ];

  return (
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h2 className="section-title">Industry Feedback</h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '1rem auto 0' }}>
          What colleagues and team leads say about my technical execution and collaborative spirit.
        </p>
      </div>

      <div className="grid grid-3" style={{ gap: '2rem' }}>
        {reviews.map((review, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card"
            style={{ padding: '2rem', position: 'relative' }}
          >
            <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', opacity: 0.1 }}>
              <Quote size={40} />
            </div>
            
            <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1.5rem' }}>
              {[1, 2, 3, 4, 5].map(star => <Star key={star} size={14} fill="var(--primary)" className="text-primary" />)}
            </div>

            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.7', fontSize: '0.95rem', minHeight: '80px' }}>
              "{review.content}"
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <img 
                src={review.avatar} 
                alt={review.name} 
                style={{ width: '45px', height: '45px', borderRadius: '50%', background: 'var(--bg-accent)' }} 
              />
              <div>
                <h4 style={{ fontSize: '1rem', margin: 0 }}>{review.name}</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>{review.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
