import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";

const Nav = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", to: "home" },
    { name: "About", to: "about" },
    { name: "Services", to: "services" },
    { name: "Experience", to: "WorkExperience" },
    { name: "Projects", to: "project" },
    { name: "Resume", to: "resume-section" },
    { name: "Contact", to: "contact" },
  ];

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: isScrolled ? '0.75rem 1rem' : '1.5rem 1rem',
        backgroundColor: isScrolled ? 'rgba(15, 23, 42, 0.85)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(16px)' : 'none',
        borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.1)' : 'none',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
      }}
    >
      {/* Scroll Progress Bar */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: 'linear-gradient(90deg, var(--primary), var(--accent))',
          transformOrigin: '0%',
          scaleX: scrollYProgress
        }}
      />

      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link
          to="home"
          spy={true}
          smooth={true}
          offset={-50}
          duration={400}
          style={{ 
            fontSize: '1.5rem', 
            fontWeight: 800, 
            cursor: 'pointer',
            background: 'linear-gradient(135deg, #38bdf8, #c084fc)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}
        >
          Nirbhay.dev
        </Link>

        {/* Desktop Menu */}
        <div style={{ display: 'flex', gap: '1.5rem' }} className="hidden md-flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              spy={true}
              smooth={true}
              offset={-70}
              duration={400}
              className="nav-link-custom"
              style={{
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer',
                color: 'var(--text-secondary)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                transition: 'var(--transition)'
              }}
              activeClass="nav-link-active"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{ 
            background: 'rgba(255, 255, 255, 0.05)', 
            border: '1px solid rgba(255, 255, 255, 0.1)', 
            color: 'white', 
            cursor: 'pointer',
            padding: '0.5rem',
            borderRadius: '0.5rem',
            display: 'none'
          }}
          className="mobile-toggle"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <style>{`
        .nav-link-custom:hover {
          color: var(--primary) !important;
        }
        .nav-link-active {
          color: var(--primary) !important;
        }
        @media (max-width: 992px) {
          .hidden { display: none !important; }
          .mobile-toggle { display: flex !important; }
        }
        @media (min-width: 993px) {
          .md-flex { display: flex !important; }
        }
      `}</style>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            style={{
              position: 'fixed',
              top: '80px',
              right: '1.5rem',
              width: '250px',
              background: 'rgba(15, 23, 42, 0.98)',
              backdropFilter: 'blur(20px)',
              borderRadius: '1.5rem',
              padding: '2rem',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
              zIndex: 999
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  spy={true}
                  smooth={true}
                  offset={-70}
                  duration={400}
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{ 
                    fontSize: '1rem', 
                    fontWeight: 600, 
                    cursor: 'pointer',
                    color: 'var(--text-secondary)',
                    padding: '0.5rem 0'
                  }}
                  activeClass="nav-link-active"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Nav;
