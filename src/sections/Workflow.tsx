import { useEffect, useRef, useState } from 'react';
import { Icon } from '../components/Icon';
import { workflow } from '../data/home';
import { vars } from '../motion/hooks';
import './workflow.css';

/**
 * One order to cash, told as one document: the sample sales order fills in as each of seven modules adds its
 * part (reservation, work order, lot, gate pass, delivery, invoice), and is stamped when posted. Beside it the
 * seven steps; picking one shows the order as it stood then. The fill runs once when the order comes on screen
 * (instantly with reduced motion) and stops for good when the visitor picks a step.
 * Chosen from three designs, 2026-12-07 (DECISIONS.md, Homepage redesign).
 */
export function Workflow() {
  const steps = workflow.steps;
  const { fields, record } = workflow;
  const [at, setAt] = useState(-1);
  const [touched, setTouched] = useState(false);
  const held = useRef(false);
  const doc = useRef<HTMLDivElement>(null);

  // Once on screen, the order fills in step by step (all at once with reduced motion), unless the visitor picks a step.
  useEffect(() => {
    const el = doc.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAt(steps.length - 1);
      return;
    }
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      let i = 0;
      timer = window.setInterval(() => {
        if (held.current) return window.clearInterval(timer);
        setAt(i);
        i += 1;
        if (i >= steps.length) window.clearInterval(timer);
      }, 650);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => { io.disconnect(); window.clearInterval(timer); };
  }, [steps.length]);

  const [no, ...rest] = workflow.caption.replace('Sample order ', '').split(' · ');
  return (
    <section id="workflow" className="section section--paper flow" aria-labelledby="flow-title">
      <div className="page flow__grid">
        <div className="flow__left">
          <h2 id="flow-title" className="h2" data-reveal>{workflow.title} <span className="grad-text">{workflow.titleSoft}</span></h2>
          <div className="flow__doc" ref={doc} data-reveal role="group" aria-label={`The order after ${at + 1} of ${steps.length} steps`}>
            <div className="flow__doc-head">
              <span className="flow__doc-icon"><Icon name="orders" size={18} /></span>
              <span>
                <b className="num">{no}</b>
                <small>{rest.join(' · ')}</small>
              </span>
              <span className="flow__stamp" data-on={at === steps.length - 1 || undefined}>{workflow.stamp}</span>
            </div>
            <dl>
              {steps.map((s, i) => (
                <div key={s.title} className="flow__row" data-on={i <= at || undefined} data-now={i === at || undefined}>
                  <dt><Icon name={s.icon} size={16} />{fields[i]}</dt>
                  <dd className="num">{i <= at ? s.doc : '—'}</dd>
                </div>
              ))}
            </dl>
            <p className="flow__sample">{workflow.sample}</p>
          </div>
        </div>
        <ol className="flow__steps" onPointerDown={() => { held.current = true; setTouched(true); }}>
          {steps.map((s, i) => (
            <li key={s.title} style={vars({ '--i': i })}>
              <button type="button" className="flow__step" aria-pressed={i === at} data-past={i < at || undefined} onClick={() => { held.current = true; setTouched(true); setAt(i); }} onFocus={() => touched && setAt(i)}>
                <span className="flow__num num">{i + 1}</span>
                <span>
                  <span className="flow__module">{s.module}</span>
                  <b>{s.title}</b>
                  <span className="flow__body">{s.body}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <p className="page flow__record"><b>{record.title}</b> {record.body}</p>
    </section>
  );
}
