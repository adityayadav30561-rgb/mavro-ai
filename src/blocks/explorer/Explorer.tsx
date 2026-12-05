import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from '../../components/Icon';
import { explorerIndustries, explorerPage as copy, flows, resolve, type Answers } from '../../data/explorer';
import { DemoLink } from '../DemoLink';
import { Choices } from './Choices';
import { Modules } from './Modules';
import { Process } from './Process';
import { Working } from './Working';
import './explorer.css';

type Phase = 'industry' | 'make' | 'sell' | 'scope' | 'fix' | 'working' | 'process' | 'modules';
const empty: Answers = { make: [], sell: [], fix: [] };

/**
 * The screens in order (user, 2026-12-05): "do you want the entire process to be fixed or a part of the
 * process"; the whole process skips "What should MAVRO fix first?", a part asks it.
 */
const sequence = (scope: string | undefined): Phase[] => [
  'industry',
  'make',
  'sell',
  'scope',
  ...(scope === 'whole' ? [] : (['fix'] as Phase[])),
  'working',
  'process',
  'modules',
];

/** How long the "working on it" moment lasts; much shorter for people who asked for less motion. */
const workingMs = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 900 : 3600;

/**
 * Explore the modules (/explore, src/data/explorer.ts): four or five questions, a short build, then the visitor's process
 * from order to payment and the modules that run it. Every phase change moves focus to the new heading, so
 * keyboard and screen-reader users follow along, and the page scrolls back to the top of the explorer.
 *
 * Each section's design was picked from three by a weighted score (docs/DECISIONS.md, "Explore the modules"):
 * cards for the questions, the process sketching itself while it works, a snake of the process (a ladder of
 * stations on phones), then priorities first.
 */
export function Explorer() {
  const [phase, setPhase] = useState<Phase>('industry');
  const [industry, setIndustry] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Answers>(empty);
  const [scope, setScope] = useState<string[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const advance = useRef<number>();
  useEffect(() => () => window.clearTimeout(advance.current), []);
  /** After a single answer is clicked: a moment to see the tick, then the next question (shorter for less motion). */
  const moveOn = (to: Phase) => {
    window.clearTimeout(advance.current);
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    advance.current = window.setTimeout(() => setPhase(to), reduce ? 120 : 420);
  };

  const flow = industry[0] ? flows[industry[0]] : undefined;
  const whole = scope[0] === 'whole';
  // The whole process has no "fix first": nothing is singled out, every module is in scope.
  const result = useMemo(() => (flow ? resolve(flow, whole ? { ...answers, fix: [] } : answers) : null), [flow, answers, whole]);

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
  const order = sequence(scope[0]);
  const questions = order.slice(0, order.indexOf('working'));
  const questionIndex = questions.indexOf(phase);
  const asking = questionIndex >= 0;
  const step = steps.find((s) => s.id === phase);

  const canNext =
    phase === 'industry' ? !!flow : phase === 'scope' ? scope.length > 0 : step ? answers[step.id].length >= step.min : false;
  const goNext = () => setPhase(order[order.indexOf(phase) + 1]);
  // Back from the process skips the build: to the last question.
  const goBack = () => setPhase(phase === 'process' ? questions[questions.length - 1] : order[order.indexOf(phase) - 1]);
  const restart = () => {
    setAnswers(empty);
    setScope([]);
    setIndustry([]);
    setPhase('industry');
  };

  const title =
    phase === 'industry'
      ? copy.intro.title
      : phase === 'scope'
        ? copy.scope.title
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
      : phase === 'scope'
        ? copy.scope.hint
        : step
          ? step.hint
          : phase === 'process' && flow
            ? whole
              ? copy.process.leadWhole(flow.who)
              : copy.process.lead(flow.who)
            : phase === 'modules' && result
              ? copy.modules.lead(result.modules.length)
              : null;

  return (
    <div className={`xx xx--${phase}`} ref={root}>
      {asking && (
        <div className="xx__progress">
          <div className="xx__bars" aria-hidden="true">
            {questions.map((_, i) => (
              <span key={i} className={i < questionIndex ? 'is-done' : i === questionIndex ? 'is-now' : ''} />
            ))}
          </div>
          <p className="xx__count">
            Question {questionIndex + 1} of {questions.length}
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
            onPick={(id) => flows[id] && moveOn('make')}
          />
        )}

        {phase === 'scope' && (
          <Choices
            name="scope"
            legend={copy.scope.title}
            single
            items={copy.scope.choices}
            selected={scope}
            onChange={setScope}
            onPick={(id) => moveOn(sequence(id)[sequence(id).indexOf('scope') + 1])}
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

        {phase === 'process' && result && <Process stages={result.stages} priorityLabel={copy.modules.priority} soonLabel={copy.modules.soon} />}

        {phase === 'modules' && result && (
          <Modules
            modules={result.modules}
            soon={result.soon}
            whole={whole}
            onRestart={restart}
            labels={{
              priority: copy.modules.priority,
              runs: copy.modules.runs,
              underneath: copy.modules.underneath,
              whole: copy.modules.whole,
              soon: copy.modules.soon,
              soonLead: copy.modules.soonLead,
              restart: copy.modules.restart,
            }}
          />
        )}
      </div>

      {phase !== 'working' && (
        <div className="xx__actions">
          {phase !== 'industry' &&
            (phase === 'modules' ? (
              // Phones: an arrow only, so the demo button keeps the row (the words stay for screen readers).
              <button type="button" className="btn btn--ghost xx__back" onClick={goBack} aria-label={copy.modules.processLink}>
                <Icon name="arrow" size={16} className="xx__back-icon" />
                <span className="xx__back-text">{copy.modules.processLink}</span>
              </button>
            ) : (
              <button type="button" className="btn btn--ghost" onClick={goBack}>
                {copy.back}
              </button>
            ))}
          {asking && (
            <button type="button" className="btn btn--primary" disabled={!canNext} onClick={goNext}>
              {questionIndex === questions.length - 1 ? copy.show : copy.next}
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
              <button type="button" className="btn btn--ghost xx__restart" onClick={restart}>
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
