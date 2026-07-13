/**
 * Navbar — Landing page navigation.
 *
 * - Transparent by default, solid on scroll
 * - Gradient Q in logo
 * - Smooth scroll to sections
 * - Mobile hamburger menu
 */
import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';
import '../../App.css';

const NAV_LINKS = [
  { label: 'Features', target: 'features' },
  { label: 'Pricing', target: 'pricing' },
  { label: 'FAQ', target: 'faq' },
];

export function Navbar() {
  const [solid, setSolid] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setSolid(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = useCallback(
    (id) => {
      setMobileOpen(false);
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    []
  );

  const handleStartFree = useCallback(() => {
    setMobileOpen(false);
    navigate('/dashboard');
  }, [navigate]);

  return (
    <>
      <nav className={`navbar${solid ? ' navbar-solid' : ''}`}>
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="navbar-logo-q">Q</span>Line
        </Link>

        {/* Desktop Links */}
        <ul className="navbar-links">
          {NAV_LINKS.map((link) => (
            <li key={link.target}>
              <button
                className="navbar-link"
                onClick={() => scrollToSection(link.target)}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop Actions */}
        <div className="navbar-actions">
          <Link
            to="/dashboard"
            className="navbar-link navbar-link-desktop"
          >
            Dashboard
          </Link>
          <span className="navbar-link-desktop">
            <Button variant="primary" size="sm" onClick={handleStartFree}>
              Start Free
            </Button>
          </span>

          {/* Mobile Hamburger */}
          <button
            className="navbar-hamburger"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`navbar-mobile-menu${mobileOpen ? ' open' : ''}`}>
        <button
          className="mobile-menu-close"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
          style={{
            alignSelf: 'flex-end',
            background: 'none',
            border: 'none',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            padding: '10px',
          }}
        >
          <X size={24} />
        </button>

        {NAV_LINKS.map((link) => (
          <button
            key={link.target}
            className="navbar-mobile-link"
            onClick={() => scrollToSection(link.target)}
            style={{ textAlign: 'left', background: 'none', border: 'none', width: '100%' }}
          >
            {link.label}
          </button>
        ))}

        <Link
          to="/dashboard"
          className="navbar-mobile-link"
          onClick={() => setMobileOpen(false)}
        >
          Dashboard
        </Link>

        <div style={{ marginTop: '20px', padding: '0 16px' }}>
          <Button variant="primary" onClick={handleStartFree} fullWidth>
            Start Free
          </Button>
        </div>
      </div>
    </>
  );
}

export default Navbar;
