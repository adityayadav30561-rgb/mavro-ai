import { Icon } from '../components/Icon';
import { implementation } from '../data/home';
import { hasPage } from '../links';
import { vars } from '../motion/hooks';
import './implementation.css';

const plan = implementation.plan;
const phaseOf = (d: number) => plan.phases.findIndex((p) => typeof p.to === 'number' && d >= p.from && d <= p.to);
const flag = (d: number) => plan.milestones.find((m) => m.day === d || (m.day > 30 && d === 30));

/**
 * Implementation (product deck, slides 25 and 28): the four phases with their points as the key, beside the first
 * month as thirty day tiles coloured by phase, with first go-live and live marked and support after it. The
 * calendar is decorative; the list carries the facts. Calendar, the user's pick of three designs, 2026-12-07
 * (DECISIONS.md, Homepage redesign).
 */
export function Implementation() {
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  return (
    <section id="implementation" className="section section--paper section--cont impl" aria-labelledby="impl-title">
      <div className="page impl__grid">
        <div className="impl__side">
          <h2 id="impl-title" className="h2" data-reveal>{implementation.title} <span className="grad-text">{implementation.titleSoft}</span></h2>
          <ol className="impl__phases">
            {plan.phases.map((p, i) => (
              <li key={p.title} data-reveal style={vars({ '--i': i })} data-p={i}>
                <span className="impl__sw" aria-hidden="true" />
                <span>
                  <span className="impl__when">{p.when}</span>
                  <b>{p.title}</b>
                  <span className="impl__pts">{p.points.join(' · ')}</span>
                </span>
              </li>
            ))}
          </ol>
          {hasPage(implementation.more.page) && <a className="more-link" href={implementation.more.page}>{implementation.more.label}<Icon name="arrow" size={14} /></a>}
        </div>
        <figure className="impl__cal" data-reveal aria-hidden="true">
          <figcaption><Icon name="calendar" size={18} />{plan.label}<span>{plan.span}</span></figcaption>
          <ol>
            {days.map((d) => {
              const f = flag(d);
              return (
                <li key={d} data-p={phaseOf(d)} data-flag={f ? '' : undefined} style={vars({ '--d': d })}>
                  <span className="num">{d}</span>
                  {f && <em>{f.label}</em>}
                </li>
              );
            })}
            <li className="impl__after" data-p={3}><Icon name="wrench" size={16} />{plan.after}</li>
          </ol>
        </figure>
      </div>
    </section>
  );
}