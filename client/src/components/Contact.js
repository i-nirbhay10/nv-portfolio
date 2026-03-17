import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, Mail, MapPin, Phone } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle, submitting, success

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");

    // Simulate API call for standalone frontend
    setTimeout(() => {
      console.log("Form submitted locally:", formData);
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    }, 1500);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="container">
      <h2 className="section-title">Get In Touch</h2>
      <div className="grid grid-2 contact-grid" style={{ gap: '2rem', alignItems: 'center' }}>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="contact-info-container"
        >
          <h3 className="contact-title" style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Let's talk about your <span className="text-gradient">next project.</span></h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.1rem' }}>
            I'm always open to new opportunities, collaborations, or just a friendly chat.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <ContactInfo icon={<Mail className="text-primary" />} label="Email" value="nirbhayverma10@gmail.com" href="mailto:nirbhayverma10@gmail.com" />
            <ContactInfo icon={<Phone className="text-secondary" />} label="Phone" value="+91 8787280055" href="tel:+918787280055" />
            <ContactInfo icon={<MapPin className="text-accent" />} label="Location" value="India" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="contact-form-card glass-card"
          style={{ padding: '3rem' }}
        >
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ textAlign: 'center', padding: '2rem 0' }}
              >
                <CheckCircle size={80} className="text-primary" style={{ marginBottom: '1.5rem' }} />
                <h3>Message Sent!</h3>
                <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>
                  Thank you for reaching out. I'll get back to you as soon as possible.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="btn-primary"
                  style={{ marginTop: '2rem' }}
                >
                  Send Another
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
              >
                <div className="form-group">
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Your Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    style={inputStyle}
                  />
                </div>
                <div className="form-group">
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    style={inputStyle}
                  />
                </div>
                <div className="form-group">
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Message</label>
                  <textarea
                    name="message"
                    required
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can I help you?"
                    style={{ ...inputStyle, resize: 'none' }}
                  />
                </div>
                <button
                  disabled={status === "submitting"}
                  type="submit"
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}
                >
                  {status === "submitting" ? "Sending..." : "Send Message"}
                  <Send size={18} />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
      <style>{`
        @media (max-width: 768px) {
           .contact-grid { gap: 3rem !important; }
           .contact-title { font-size: 1.5rem !important; }
           .contact-form-card { padding: 2rem !important; }
           .contact-info-container p { margin-bottom: 2rem !important; }
        }
      `}</style>
    </div>
  );
};

const ContactInfo = ({ icon, label, value, href }) => (
  <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
    <div style={{
      width: '50px',
      height: '50px',
      borderRadius: '12px',
      background: 'rgba(255,255,255,0.05)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '1px solid rgba(255,255,255,0.1)'
    }}>
      {icon}
    </div>
    <div>
      <h5 style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</h5>
      {href ? (
        <a href={href} style={{ fontSize: '1.1rem', fontWeight: 600 }}>{value}</a>
      ) : (
        <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>{value}</span>
      )}
    </div>
  </div>
);

const inputStyle = {
  width: '100%',
  padding: '1rem',
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '0.75rem',
  color: 'white',
  fontSize: '1rem',
  outline: 'none',
  transition: 'all 0.3s ease',
};

export default Contact;
