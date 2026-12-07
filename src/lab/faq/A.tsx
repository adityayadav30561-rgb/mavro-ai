import { Icon } from '../../components/Icon';
import { faqSlug } from '../../blocks/FaqBlock';
import { faq } from '../../data/home';
import { site } from '../../data/site';
import { useTabs } from '../../motion/hooks';
import { AnswerLink, items, topics } from './shared';
import './a.css';

export const name = 'Conversation: pick a topic, its questions and answers read as a chat thread';

export default function FaqA() {
  const { active, tabProps } = useTabs(topics.length, 'fca', 0);
  return (
    <section id="faq" className="section fca" aria-labelledby="faq-title">
      <div className="page fca__grid">
        <div className="fca__side">
          <h2 id="faq-title" className="h2" data-reveal>
            {faq.title} <span className="mark">{faq.titleGrad}</span>
          </h2>
          <div className="fca__topics" role="tablist" aria-label="Question topics" aria-orientation="vertical">
            {topics.map((t, i) => (
              <button key={t.key} className="fca__topic" {...tabProps(i)} aria-controls={`fca-p${i}`}>
                <span className="fca__ticon"><Icon name={t.icon} size={18} /></span>
                <span>{t.label}</span>
                <b>{t.items.length}</b>
              </button>
            ))}
          </div>
        </div>
        <div className="fca__window">
          <div className="fca__bar" aria-hidden="true">
            <span className="fca__dot" />
            <b>Ask MAVRO</b>
            <span>{topics[active].label}</span>
          </div>
          {topics.map((t, i) => (
            <div key={t.key} className="fca__thread" role="tabpanel" id={`fca-p${i}`} aria-labelledby={`fca-tab-${i}`} hidden={active !== i}>
              {t.items.map((n, j) => {
                const it = items[n];
                return (
                  <article key={it.q} id={faqSlug(it.q)} className="fca__pair" style={{ animationDelay: `${j * 120}ms` }}>
                    <h3 className="fca__q">{it.q}</h3>
                    <div className="fca__a">
                      <p>{it.a}</p>
                      <AnswerLink item={it} className="fca__link" />
                    </div>
                  </article>
                );
              })}
            </div>
          ))}
          <p className="fca__more">
            <Icon name="mail" size={16} />
            <span>
              <b>{faq.more}</b> {faq.moreBody} <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
