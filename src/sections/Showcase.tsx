import { Screen } from '../components/Screen';
import { showcase } from '../data/home';
import { useTabs } from '../motion/hooks';
import './showcase.css';

/**
 * A closer look at the product: the real interface (captured from /prototype), as five teams see it. A centred
 * headline, the five teams as tabs, one wide framed screen, and the team's promise in a caption card over the
 * screen's corner (under it on phones). Theatre, the user's pick of three designs, 2026-12-07 (DECISIONS.md,
 * Homepage redesign).
 */
export function Showcase() {
  const { active, tabProps, panelProps } = useTabs(showcase.views.length, 'view');
  const view = showcase.views[active];
  return (
    <section id="product" className="section section--paper show" aria-labelledby="show-title">
      <div className="page">
        <header className="head head--center" data-reveal>
          <h2 id="show-title" className="h2">
            {showcase.title} <span className="mark">{showcase.titleSoft}</span>
          </h2>
        </header>
        <div className="show__tabs" role="tablist" aria-label="Team" data-reveal>
          {showcase.views.map((item, i) => (
            <button key={item.name} type="button" className="show__tab" {...tabProps(i)}>
              {item.name}
            </button>
          ))}
        </div>
        <div className="show__stage" data-reveal>
          <div className="show__frame" {...panelProps}>
            <div className="show__bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span>mavro.ai / {view.name.toLowerCase()}</span>
            </div>
            <Screen
              key={view.screen}
              name={view.screen}
              alt={view.alt}
              className="show__screen"
              sizes="(max-width: 1023px) 92vw, 70rem"
            />
          </div>
          <div className="show__cap" key={`${view.name}-cap`}>
            <b>{view.title}</b>
            <span>{view.body}</span>
          </div>
        </div>
        <p className="show__note">{showcase.note}</p>
      </div>
    </section>
  );
}
