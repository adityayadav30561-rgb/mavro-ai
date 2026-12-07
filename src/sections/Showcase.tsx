import { useEffect, useRef, useState } from 'react';
import { Icon, type IconName } from '../components/Icon';
import { Screen } from '../components/Screen';
import { showcase } from '../data/home';
import { useTabs, vars } from '../motion/hooks';
import './showcase.css';

const icons: Record<string, IconName> = { Leadership: 'eye', Sales: 'orders', Production: 'production', Stores: 'inventory', Finance: 'finance' };
const STEP = 7000;

/**
 * A closer look at the product: the real interface (captured from /prototype), as five teams see it. Left: the
 * teams as a list, each with its one-line promise; the selected one opens its explanation. Right: the five
 * screens stacked as a deck, the selected one in front. While the section is on screen the list tours itself
 * (a progress line under the team); it stops for good once the visitor picks a team or presses pause, and never
 * runs with reduced motion. Chosen from three designs, 2026-12-07 (DECISIONS.md, Homepage redesign).
 */
export function Showcase() {
  const n = showcase.views.length;
  const { active, tabProps, panelProps } = useTabs(n, 'view');
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);
  const root = useRef<HTMLElement>(null);
  const tabs = useRef<HTMLDivElement>(null);

  // Tour on its own only while on screen, never with reduced motion, and never again once the visitor picks a team.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => setPlaying((p) => (e.isIntersecting ? p || true : false)), { threshold: 0.4 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);
  const running = playing && !held;
  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => {
      const next = tabs.current?.querySelectorAll<HTMLButtonElement>('[role=tab]')[(active + 1) % n];
      next?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    }, STEP);
    return () => window.clearTimeout(t);
  }, [running, active, n]);

  const stop = () => setHeld(true);

  return (
    <section ref={root} id="product" className="section section--paper show" aria-labelledby="show-title">
      <div className="page show__grid">
        <div className="show__side">
          <h2 id="show-title" className="h2" data-reveal>
            {showcase.title} <span className="mark">{showcase.titleSoft}</span>
          </h2>
          <div ref={tabs} className="show__list" role="tablist" aria-label="Team" aria-orientation="vertical" data-reveal onPointerDown={stop} onKeyDown={stop}>
            {showcase.views.map((item, i) => (
              <button key={item.name} type="button" className="show__item" {...tabProps(i)} data-run={(i === active && running) || undefined} style={vars({ '--step': `${STEP}ms` })}>
                <span className="show__icon">
                  <Icon name={icons[item.name]} size={18} />
                </span>
                <span className="show__text">
                  <span className="show__team">{item.name}</span>
                  <span className="show__title">{item.title}</span>
                  <span className="show__body">{item.body}</span>
                </span>
                <span className="show__progress" aria-hidden="true" />
              </button>
            ))}
          </div>
          {playing && (
            <button type="button" className="show__pause" onClick={() => setHeld((h) => !h)}>
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                {held ? <path d="M3 1.5v9l7.5-4.5z" fill="currentColor" /> : <path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" fill="currentColor" />}
              </svg>
              {held ? 'Play the tour' : 'Pause the tour'}
            </button>
          )}
        </div>
        <div className="show__deck" data-reveal {...panelProps}>
          {showcase.views.map((item, i) => {
            const d = (i - active + n) % n;
            return (
              <div key={item.screen} className="show__card" style={vars({ '--d': d })} data-far={d >= 3 || undefined} aria-hidden={d !== 0 || undefined}>
                <Screen name={item.screen} alt={d === 0 ? item.alt : ''} className="show__screen" sizes="(max-width: 1023px) 92vw, 52rem" />
              </div>
            );
          })}
          <p className="show__note">{showcase.note}</p>
        </div>
      </div>
    </section>
  );
}
