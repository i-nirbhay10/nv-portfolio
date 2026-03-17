import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { Link } from "react-scroll";

const Footer = () => {
  return (
    <footer style={{ background: 'var(--bg-main)', borderTop: '1px solid rgba(255,255,255,0.05)', padding: '5rem 0 2rem 0' }}>
      <div className="container">
        <div className="grid grid-3" style={{ gap: '4rem', marginBottom: '4rem' }}>
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Nirbhay<span className="text-gradient">.dev</span></h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Building high-performance applications with modern tech stacks and exceptional user experiences.
            </p>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <FooterSocialLink href="https://github.com/i-nirbhay10" icon={<Github size={20} />} />
              <FooterSocialLink href="https://www.linkedin.com/in/nirbhay-verma-441695217/" icon={<Linkedin size={20} />} />
              <FooterSocialLink href="mailto:nirbhayverma10@gmail.com" icon={<Mail size={20} />} />
            </div>
          </div>

          <div>
            <h4 style={{ marginBottom: '1.5rem' }}>Quick Links</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <FooterLink to="home">Home</FooterLink>
              <FooterLink to="about">About</FooterLink>
              <FooterLink to="project">Projects</FooterLink>
              <FooterLink to="contact">Contact</FooterLink>
            </div>
          </div>

          <div>
            <h4 style={{ marginBottom: '1.5rem' }}>Location</h4>
            <p style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Based in India • Available for remote opportunities worldwide.
            </p>
            <div className="glass-card" style={{ marginTop: '1.5rem', padding: '1rem', textAlign: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Ready to collaborate?</span>
              <br />
              <Link to="contact" smooth={true} style={{ color: 'var(--primary)', fontWeight: 600, cursor: 'pointer' }}>Let's talk</Link>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '2rem' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            © {new Date().getFullYear()} Nirbhay Verma. Inspired by Excellence.
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Built with React & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
};

const FooterLink = ({ to, children }) => (
  <Link 
    to={to} 
    smooth={true} 
    offset={-70}
    style={{ color: 'var(--text-secondary)', cursor: 'pointer', transition: 'var(--transition)' }}
    onMouseEnter={(e) => e.target.style.color = 'var(--primary)'}
    onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
  >
    {children}
  </Link>
);

const FooterSocialLink = ({ href, icon }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noreferrer"
    style={{ 
        width: '40px', 
        height: '40px', 
        borderRadius: '10px', 
        background: 'rgba(255,255,255,0.05)', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        color: 'var(--text-secondary)',
        transition: 'var(--transition)',
        border: '1px solid rgba(255,255,255,0.1)'
    }}
    onMouseEnter={(e) => {
        e.currentTarget.style.background = 'var(--primary)';
        e.currentTarget.style.color = 'white';
    }}
    onMouseLeave={(e) => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
        e.currentTarget.style.color = 'var(--text-secondary)';
    }}
  >
    {icon}
  </a>
);

export default Footer;
