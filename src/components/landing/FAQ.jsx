/**
 * FAQ — Accordion-style frequently asked questions.
 */
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useAnimateOnScroll } from '../../hooks/useAnimateOnScroll';
import { faqItems } from '../../data/mockData';

export function FAQ() {
  const [sectionRef, sectionVisible] = useAnimateOnScroll();
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section
      id="faq"
      ref={sectionRef}
      className={`section animate-on-scroll${sectionVisible ? ' visible' : ''}`}
      style={{ background: 'var(--bg-primary)' }}
    >
      <div className="container" style={{ maxWidth: '800px' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <h2 className="text-h1" style={{ marginBottom: '16px' }}>
            Frequently asked <span className="text-gradient">questions</span>
          </h2>
          <p className="text-body-lg text-secondary">
            Everything you need to know about QLine.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {faqItems.map((item, i) => (
            <div
              key={i}
              style={{
                background: 'var(--glass-bg)',
                border: '1px solid var(--glass-border)',
                borderRadius: '12px',
                overflow: 'hidden',
                transition: 'all 200ms ease',
                borderColor: openIndex === i ? 'var(--glass-border-hover)' : undefined,
              }}
            >
              <button
                onClick={() => toggle(i)}
                style={{
                  width: '100%',
                  padding: '20px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                  color: 'var(--text-primary)',
                  fontSize: '15px',
                  fontWeight: 500,
                  fontFamily: "'Inter', system-ui, sans-serif",
                }}
              >
                <span>{item.q}</span>
                <ChevronDown
                  size={18}
                  style={{
                    color: 'var(--text-tertiary)',
                    transition: 'transform 300ms ease',
                    transform: openIndex === i ? 'rotate(180deg)' : 'rotate(0deg)',
                    flexShrink: 0,
                  }}
                />
              </button>
              <div
                style={{
                  maxHeight: openIndex === i ? '300px' : '0',
                  overflow: 'hidden',
                  transition: 'max-height 400ms ease, padding 300ms ease',
                  padding: openIndex === i ? '0 24px 20px' : '0 24px 0',
                }}
              >
                <p style={{
                  color: 'var(--text-secondary)',
                  fontSize: '14px',
                  lineHeight: 1.7,
                  margin: 0,
                }}>
                  {item.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
