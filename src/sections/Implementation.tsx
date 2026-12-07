import { Icon } from '../components/Icon';
import { implementation } from '../data/home';
import { hasPage } from '../links';
import { vars } from '../motion/hooks';
import './implementation.css';

const plan = implementation.plan;
const R = 44;
const C = 2 * Math.PI * R;

/**
 * Implementation (product deck, slides 25 and 28): the 30 days as a ring that fills phase by phase around the
 * number, and the four phases as a stepped path with their points. The ring is decorative; the steps carry the
 * facts. Chosen from three designs, 2026-12-07 (DECISIONS.md, Homepage redesign).
 */
export function Implementation() {
  const segs = plan.phases.filter((p) => typeof p.to === 'number') as { from: number; to: number; title: string }[];
  return (
    <section id="implementation" className="section section--paper impl" aria-labelledby="impl-title">
      <div className="page impl__grid">
        <div className="impl__dial" data-reveal aria-hidden="true">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r={R} className="impl__track" />
            {segs.map((p, i) => (
              <circle key={p.title} cx="50" cy="50" r={R} className="impl__seg" data-p={i}
                style={vars({ '--len': `${((p.to - p.from + 1) / 30) * C - 1.2}`, '--off': `${(-(p.from - 1) / 30) * C}`, '--c': `${C}`, '--i': i })} />
            ))}
          </svg>
          <div className="impl__num"><b className="num">30</b><span>{implementation.dial}</span></div>
        </div>
        <div className="impl__side">
          <h2 id="impl-title" className="h2" data-reveal>{implementation.title} <span className="grad-text">{implementation.titleSoft}</span></h2>
          <ol className="impl__steps">
            {plan.phases.map((p, i) => (
              <li key={p.title} data-reveal data-p={i} style={vars({ '--i': i })}>
                <span className="impl__icon"><Icon name={p.icon} size={18} /></span>
                <div>
                  <span className="impl__when">{p.when}</span>
                  <b>{p.title}</b>
                  <ul>{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
          {hasPage(implementation.more.page) && <a className="more-link" href={implementation.more.page}>{implementation.more.label}<Icon name="arrow" size={14} /></a>}
        </div>
      </div>
    </section>
  );
}
