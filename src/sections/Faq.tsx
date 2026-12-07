import { useEffect } from 'react';
import { Icon } from '../components/Icon';
import { faqSlug, type FaqItem } from '../blocks/FaqBlock';
import { faq } from '../data/home';
import { site } from '../data/site';
import { useHref } from '../routing';
import './faq.css';

const items = faq.items as readonly FaqItem[];
const top: readonly number[] = faq.top;

function AnswerLink({ item }: { item: FaqItem }) {
  const href = useHref();
  if (!item.link) return null;
  return (
    <a href={href(item.link.href)} className="hfaq__link">
      {item.link.label}
      <Icon name="arrow" size={14} />
    </a>
  );
}

/**
 * The homepage FAQ, answers first: the most-asked questions (faq.top) answered openly in cards, the rest as
 * questions in two columns that open in place. Every answer is in the prerendered HTML; the same items feed the
 * homepage route's FAQPage structured data (src/routes.ts). A #faq-<question> link opens that question.
 * Other pages use blocks/FaqBlock. The user's pick of three designs, 2026-12-07 (DECISIONS.md).
 */
export function Faq() {
  useEffect(() => {
    const open = () => {
      const el = window.location.hash ? document.getElementById(window.location.hash.slice(1)) : null;
      if (el instanceof HTMLDetailsElement) el.open = true;
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, []);

  const rest = items.map((it, n) => ({ it, n })).filter(({ n }) => !top.includes(n));
  const half = Math.ceil(rest.length / 2);
  return (
    <section id="faq" className="section hfaq" aria-labelledby="faq-title">
      <div className="page">
        <div className="hfaq__head" data-reveal>
          <h2 id="faq-title" className="h2">
            {faq.title} <span className="mark">{faq.titleGrad}</span>
          </h2>
          <p className="hfaq__ask">
            <b>{faq.more}</b> {faq.moreBody} <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
          </p>
        </div>
        <div className="hfaq__top">
          {top.map((n, i) => {
            const it = items[n];
            return (
              <article key={it.q} id={faqSlug(it.q)} className="hfaq__card" data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                <h3>{it.q}</h3>
                <p>{it.a}</p>
                <AnswerLink item={it} />
              </article>
            );
          })}
        </div>
        <div className="hfaq__rest">
          {[rest.slice(0, half), rest.slice(half)].map((col, c) => (
            <div key={c} className="hfaq__col">
              {col.map(({ it }) => (
                <details key={it.q} id={faqSlug(it.q)} className="hfaq__item">
                  <summary>
                    <h3>{it.q}</h3>
                    <Icon name="chevron" size={16} />
                  </summary>
                  <div className="hfaq__a">
                    <p>{it.a}</p>
                    <AnswerLink item={it} />
                  </div>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
