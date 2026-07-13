/**
 * FinalCTA — Full-width gradient call-to-action section.
 */
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { useAnimateOnScroll } from '../../hooks/useAnimateOnScroll';

export function FinalCTA() {
  const [sectionRef, sectionVisible] = useAnimateOnScroll();

  return (
    <section
      ref={sectionRef}
      className={`section animate-on-scroll${sectionVisible ? ' visible' : ''}`}
      style={{ padding: '0 24px 96px' }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-violet))',
          backgroundSize: '200% 200%',
          animation: 'gradientShift 15s ease-in-out infinite',
          borderRadius: '24px',
          padding: '80px 48px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Ambient glow */}
        <div
          style={{
            position: 'absolute',
            top: '-50%',
            left: '-20%',
            width: '140%',
            height: '200%',
            background: 'radial-gradient(ellipse at 30% 50%, rgba(255,255,255,0.08) 0%, transparent 60%)',
            pointerEvents: 'none',
          }}
        />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <h2
            style={{
              fontSize: 'clamp(28px, 5vw, 44px)',
              fontWeight: 700,
              color: '#ffffff',
              marginBottom: '16px',
              letterSpacing: '-0.02em',
              lineHeight: 1.15,
            }}
          >
            Ready to eliminate waiting rooms?
          </h2>
          <p
            style={{
              fontSize: '18px',
              color: 'rgba(255,255,255,0.85)',
              marginBottom: '40px',
              maxWidth: '500px',
              marginLeft: 'auto',
              marginRight: 'auto',
              lineHeight: 1.6,
            }}
          >
            Join the clinics already using QLine to deliver faster, better patient experiences.
          </p>

          <div
            style={{
              display: 'flex',
              gap: '16px',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <Link
              to="/dashboard"
              className="btn"
              style={{
                background: '#ffffff',
                color: '#0a0a0f',
                padding: '14px 32px',
                fontSize: '16px',
                fontWeight: 600,
                borderRadius: '10px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              Start Free <ArrowRight size={18} />
            </Link>
            <a
              href="#"
              className="btn"
              style={{
                background: 'rgba(255,255,255,0.15)',
                color: '#ffffff',
                padding: '14px 32px',
                fontSize: '16px',
                fontWeight: 500,
                borderRadius: '10px',
                border: '1px solid rgba(255,255,255,0.25)',
                backdropFilter: 'blur(10px)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Calendar size={18} /> Schedule Demo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FinalCTA;
