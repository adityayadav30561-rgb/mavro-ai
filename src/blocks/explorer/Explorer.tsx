import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from '../../components/Icon';
import { explorerIndustries, explorerPage as copy, flows, resolve, type Answers } from '../../data/explorer';
import { DemoLink } from '../DemoLink';
import { Choices } from './Choices';
import { Modules } from './Modules';
import { Process } from './Process';
import { Working } from './Working';
import './explorer.css';

type Phase = 'industry' | 'make' | 'sell' | 'fix' | 'working' | 'process' | 'modules';
const QUESTIONS = 4;
const empty: Answers = { make: [], sell: [], fix: [] };

/** How long the "working on it" moment lasts; much shorter for people who asked for less motion. */
const workingMs = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 900 : 3600;

/**
 * Explore the modules (/explore, src/data/explorer.ts): four questions, a short build, then the visitor's process
 * from order to payment and the modules that run it. Every phase change moves focus to the new heading, so
 * keyboard and screen-reader users follow along, and the page scrolls back to the top of the explorer.
 *
 * Each section's design was picked from three by a weighted score (docs/DECISIONS.md, "Explore the modules"):
 * cards for the questions, the process sketching itself while it works, a timeline, then priorities first.
 */
export function Explorer() {
  const [phase, setPhase] = useState<Phase>('industry');
  const [industry, setIndustry] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Answers>(empty);
  const heading = useRef<HTMLHeadingElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  const flow = industry[0] ? flows[industry[0]] : undefined;
  const result = useMemo(() => (flow ? resolve(flow, answers) : null), [flow, answers]);

  useEffect(() => {
    // Not on first render: only after the visitor moves on.
    if (!started.current) {
      started.current = true;
      return;
    }
    heading.current?.focus({ preventScroll: true });
    const top = root.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) root.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [phase]);

  const finishWorking = useCallback(() => setPhase('process'), []);

  const steps = flow?.steps ?? [];
  const questionIndex = phase === 'industry' ? 0 : steps.findIndex((s) => s.id === phase) + 1;
  const asking = phase === 'industry' || steps.some((s) => s.id === phase);
  const step = steps.find((s) => s.id === phase);

  const canNext = phase === 'industry' ? !!flow : step ? answers[step.id].length >= step.min : false;
  const goNext = () => {
    if (phase === 'industry') return setPhase('make');
    const i = steps.findIndex((s) => s.id === phase);
    setPhase(i < steps.length - 1 ? steps[i + 1].id : 'working');
  };
  const goBack = () => {
    const i = steps.findIndex((s) => s.id === phase);
    if (phase === 'make') return setPhase('industry');
    if (i > 0) return setPhase(steps[i - 1].id);
    if (phase === 'modules') return setPhase('process');
    if (phase === 'process') return setPhase('fix');
  };
  const restart = () => {
    setAnswers(empty);
    setIndustry([]);
    setPhase('industry');
  };

  const title =
    phase === 'industry'
      ? copy.intro.title
      : step
        ? step.title
        : phase === 'process'
          ? copy.process.title
          : phase === 'modules'
            ? copy.modules.title
            : copy.working[0];
  const hint =
    phase === 'industry'
      ? copy.intro.hint
      : step
        ? step.hint
        : phase === 'process' && flow
          ? copy.process.lead(flow.who)
          : phase === 'modules' && result
            ? copy.modules.lead(result.modules.length)
            : null;

  return (
    <div className={`xx xx--${phase}`} ref={root}>
      {asking && (
        <div className="xx__progress">
          <div className="xx__bars" aria-hidden="true">
            {Array.from({ length: QUESTIONS }, (_, i) => (
              <span key={i} className={i < questionIndex ? 'is-done' : i === questionIndex ? 'is-now' : ''} />
            ))}
          </div>
          <p className="xx__count">
            Question {questionIndex + 1} of {QUESTIONS}
          </p>
        </div>
      )}

      <div className="xx__head" key={`head-${phase}`}>
        {phase !== 'working' && (
          <h2 className="xx__title" ref={heading} tabIndex={-1}>
            {title}
          </h2>
        )}
        {hint && <p className="xx__hint">{hint}</p>}
      </div>

      <div className="xx__body" key={`body-${phase}`}>
        {phase === 'industry' && (
          <Choices
            name="industry"
            legend={copy.intro.title}
            single
            items={explorerIndustries().map((i) => ({
              id: i.slug,
              label: i.name,
              note: i.who,
              icon: i.icon,
              disabled: i.live ? undefined : copy.soon,
            }))}
            selected={industry}
            onChange={setIndustry}
          />
        )}

        {step && (
          <Choices
            name={step.id}
            legend={step.title}
            items={step.choices}
            selected={answers[step.id]}
            onChange={(selected) => setAnswers({ ...answers, [step.id]: selected })}
          />
        )}

        {phase === 'working' && result && (
          <>
            <h2 className="sr-only" ref={heading} tabIndex={-1}>
              {copy.working[0]}
            </h2>
            <Working
              lines={copy.working}
              stages={result.stages}
              duration={workingMs()}
              onDone={finishWorking}
            />
          </>
        )}

        {phase === 'process' && result && <Process stages={result.stages} priorityLabel={copy.modules.priority} />}

        {phase === 'modules' && result && (
          <Modules
            modules={result.modules}
            labels={{ priority: copy.modules.priority, runs: copy.modules.runs, underneath: copy.modules.underneath }}
          />
        )}
      </div>

      {phase !== 'working' && (
        <div className="xx__actions">
          {phase !== 'industry' && (
            <button type="button" className="btn btn--ghost" onClick={goBack}>
              {phase === 'modules' ? copy.modules.processLink : copy.back}
            </button>
          )}
          {asking && (
            <button type="button" className="btn btn--primary" disabled={!canNext} onClick={goNext}>
              {phase === 'fix' ? copy.show : copy.next}
              <Icon name="arrow" size={16} className="btn__arrow" />
            </button>
          )}
          {phase === 'process' && (
            <button type="button" className="btn btn--primary" onClick={() => setPhase('modules')}>
              {copy.process.next}
              <Icon name="arrow" size={16} className="btn__arrow" />
            </button>
          )}
          {phase === 'modules' && result && flow && (
            <>
              <button type="button" className="btn btn--ghost" onClick={restart}>
                {copy.modules.restart}
              </button>
              <DemoLink
                interest={null}
                module={`${flow.industry}: ${result.modules.map((m) => m.entry.name).join(', ')}`}
                className="btn btn--primary"
              >
                {copy.modules.demo}
                <Icon name="arrow" size={16} className="btn__arrow" />
              </DemoLink>
            </>
          )}
        </div>
      )}
    </div>
  );
}
