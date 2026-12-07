import { useEffect, useState } from 'react';
import { Icon } from '../components/Icon';
import { SectionHead } from '../blocks/SectionHead';
import { faqSlug, type FaqItem } from '../blocks/FaqBlock';
import { useHref } from '../routing';
import { faq } from '../data/home';
import { site } from '../data/site';
import './faq.css';

const pad = (n: number) => String(n).padStart(2, '0');

const items = faq.items as readonly FaqItem[];

/**
 * The homepage FAQ: every question listed and numbered, the chosen answer open beside them (on phones, under
 * its question). All answers are in the prerendered HTML; the same items feed the homepage route's FAQPage
 * structured data (src/routes.ts). A #faq-<question> link opens that question. Other pages use blocks/FaqBlock.
 * Chosen from three designs, 2026-12-07 (DECISIONS.md, Homepage redesign).
 */
export function Faq() {
  const href = useHref();
  const [open, setOpen] = useState(0);

  useEffect(() => {
    const pick = () => {
      const n = items.findIndex((it) => `#${faqSlug(it.q)}` === window.location.hash);
      if (n >= 0) setOpen(n);
    };
    pick();
    window.addEventListener('hashchange', pick);
    return () => window.removeEventListener('hashchange', pick);
  }, []);
  return (
    <section id="faq" className="section section--paper hfaq" aria-labelledby="faq-title">
      <div className="page">
        <SectionHead id="faq-title" title={faq.title} rest={faq.titleGrad} treatment="mark" />
        <div className="hfaq__grid">
          {items.map((it, i) => (
            <div key={it.q} className="hfaq__row" id={faqSlug(it.q)}>
              <h3 className="hfaq__q">
                <button
                  type="button"
                  aria-expanded={open === i}
                  aria-controls={`hfaq-a${i}`}
                  onClick={() => setOpen(i)}
                >
                  <span className="hfaq__n">{pad(i + 1)}</span>
                  <span>{it.q}</span>
                  <Icon name="arrow" size={16} />
                </button>
              </h3>
              <div className="hfaq__a" id={`hfaq-a${i}`} hidden={open !== i}>
                <p className="hfaq__count" aria-hidden="true">
                  {pad(i + 1)} / {items.length}
                </p>
                <p className="hfaq__big" aria-hidden="true">
                  {it.q}
                </p>
                <p className="hfaq__text">{it.a}</p>
                {it.link && (
                  <a href={href(it.link.href)} className="hfaq__link">
                    {it.link.label}
                    <Icon name="arrow" size={14} />
                  </a>
                )}
              </div>
            </div>
          ))}
          <div className="hfaq__more">
            <Icon name="mail" size={18} />
            <p>
              <b>{faq.more}</b> {faq.moreBody} <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
