import { Icon } from '../components/Icon';
import { workflow } from '../data/home';
import { vars } from '../motion/hooks';
import './workflow.css';

/**
 * Order to cash across seven modules, as one rail: a line draws itself through seven stations (each lights up in
 * turn), each with its module, what happens and the document it adds to the sample order. Vertical on tablets and
 * phones. Rail, the user's pick of three designs, 2026-12-07 (DECISIONS.md, Homepage redesign).
 */
export function Workflow() {
  const steps = workflow.steps;
  return (
    <section id="workflow" className="section section--paper flow" aria-labelledby="flow-title">
      <div className="page">
        <header className="head head--center" data-reveal>
          <h2 id="flow-title" className="h2">{workflow.title} <span className="grad-text">{workflow.titleSoft}</span></h2>
        </header>
        <p className="flow__caption num" data-reveal>{workflow.caption}</p>
        <ol className="flow__rail" data-reveal style={vars({ '--n': steps.length })}>
          {steps.map((s, i) => (
            <li key={s.title} style={vars({ '--i': i })}>
              <span className="flow__dot"><Icon name={s.icon} size={20} /></span>
              <span className="flow__module">{s.module}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <span className="flow__doc num">{s.doc}</span>
            </li>
          ))}
        </ol>
        <p className="flow__record" data-reveal><b>{workflow.record.title}</b> {workflow.record.body}</p>
      </div>
    </section>
  );
}