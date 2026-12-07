import { Icon } from '../components/Icon';
import { proof } from '../data/home';
import { hasPage } from '../links';
import { vars } from '../motion/hooks';
import './customer-proof.css';

/**
 * Customer stories (product deck, slide 23; anonymised, approved 2026-10-23): the three results are the
 * figures that lead, each with its before, the project, the client and what was built. The full stories, with
 * deliverables and modules, are on /customers (blocks/StoryCards). One of the page's two dark bands.
 * Chosen from three designs, 2026-12-07 (DECISIONS.md, Homepage redesign).
 */
export function CustomerProof() {
  if (proof.stories.length === 0) return null;
  return (
    <section id="stories" className="section section--night proof" aria-labelledby="proof-title">
      <div className="proof__glow" aria-hidden="true" />
      <div className="page">
        <header className="head head--split" data-reveal>
          <h2 id="proof-title" className="h2">{proof.title} <span className="mark">{proof.titleMark}</span></h2>
          <p className="lead">{proof.lead}</p>
        </header>
        <ol className="proof__list">
          {proof.stories.map((s, i) => (
            <li key={s.project} data-reveal style={vars({ '--i': i })}>
              <p className="proof__before">{s.result.before ? <><s>{s.result.before}</s><Icon name="arrow" size={16} /></> : <span>&nbsp;</span>}</p>
              <p className="proof__after num">{s.result.after}</p>
              <p className="proof__label">{s.result.label}</p>
              <h3>{s.project}</h3>
              <p className="proof__who">{s.client} · {s.sector}</p>
              <p className="proof__built">{s.built}</p>
            </li>
          ))}
        </ol>
        {hasPage(proof.more.page) && <p className="proof__more"><a className="more-link" href={proof.more.page}>{proof.more.label}<Icon name="arrow" size={14} /></a></p>}
      </div>
    </section>
  );
}
