import { Icon } from '../../components/Icon';
import { faqSlug } from '../../blocks/FaqBlock';
import { faq } from '../../data/home';
import { site } from '../../data/site';
import { AnswerLink, items } from './shared';
import './b.css';

export const name = 'Answers first: the four most-asked questions answered openly, the other twelve below';

const top = [0, 3, 5, 11];

export default function FaqB() {
  const rest = items.map((it, n) => ({ it, n })).filter(({ n }) => !top.includes(n));
  const half = Math.ceil(rest.length / 2);
  return (
    <section id="faq" className="section fcb" aria-labelledby="faq-title">
      <div className="page">
        <div className="fcb__head" data-reveal>
          <h2 id="faq-title" className="h2">
            {faq.title} <span className="mark">{faq.titleGrad}</span>
          </h2>
          <p className="fcb__ask">
            <b>{faq.more}</b> {faq.moreBody} <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
          </p>
        </div>
        <div className="fcb__top">
          {top.map((n, i) => {
            const it = items[n];
            return (
              <article key={it.q} id={faqSlug(it.q)} className="fcb__card" data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                <h3>{it.q}</h3>
                <p>{it.a}</p>
                <AnswerLink item={it} className="fcb__link" />
              </article>
            );
          })}
        </div>
        <div className="fcb__rest">
          {[rest.slice(0, half), rest.slice(half)].map((col, c) => (
            <div key={c} className="fcb__col">
              {col.map(({ it }) => (
                <details key={it.q} id={faqSlug(it.q)} className="fcb__item">
                  <summary>
                    <h3>{it.q}</h3>
                    <Icon name="chevron" size={16} />
                  </summary>
                  <div className="fcb__a">
                    <p>{it.a}</p>
                    <AnswerLink item={it} className="fcb__link" />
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
