import { Icon } from '../../components/Icon';
import { faqSlug } from '../../blocks/FaqBlock';
import { faq } from '../../data/home';
import { site } from '../../data/site';
import { AnswerLink, items, topics } from './shared';
import './c.css';

export const name = 'Handbook: the questions grouped under five topics, a sticky headline and contact card beside them';

export default function FaqC() {
  return (
    <section id="faq" className="section fcc" aria-labelledby="faq-title">
      <div className="page fcc__grid">
        <div className="fcc__side" data-reveal>
          <h2 id="faq-title" className="h2">
            {faq.title} <span className="mark">{faq.titleGrad}</span>
          </h2>
          <p className="fcc__count"><b className="num">{items.length}</b> answers in {topics.length} topics</p>
          <div className="fcc__ask">
            <span className="fcc__ask-icon" aria-hidden="true"><Icon name="headset" size={20} /></span>
            <div>
              <b>{faq.more}</b>
              <p>{faq.moreBody}</p>
              <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
            </div>
          </div>
        </div>
        <div className="fcc__groups">
          {topics.map((t, g) => (
            <section key={t.key} className="fcc__group" aria-labelledby={`fcc-g${g}`}>
              <h3 id={`fcc-g${g}`} className="fcc__topic">
                <span className="fcc__ticon" aria-hidden="true"><Icon name={t.icon} size={18} /></span>
                {t.label}
              </h3>
              {t.items.map((n) => {
                const it = items[n];
                return (
                  <details key={it.q} id={faqSlug(it.q)} className="fcc__item" open={n === 0}>
                    <summary>
                      <h4>{it.q}</h4>
                      <span className="fcc__plus" aria-hidden="true" />
                    </summary>
                    <div className="fcc__a">
                      <p>{it.a}</p>
                      <AnswerLink item={it} className="fcc__link" />
                    </div>
                  </details>
                );
              })}
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
