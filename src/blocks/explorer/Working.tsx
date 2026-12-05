import { useEffect, useState } from 'react';
import type { ResultStage } from '../../data/explorer';
import { vars } from './vars';

interface WorkingProps {
  lines: string[];
  stages: ResultStage[];
  /** Total time before `onDone`; each line takes an equal share. 0 keeps it running (the design lab). */
  duration: number;
  onDone?: () => void;
}

/**
 * The "working on it" moment between the questions and the result (design B, "sketch", chosen by score): the
 * process draws itself, a preview of the next screen. Short (a few seconds), honest (it really is building the
 * result from the answers) and announced to screen readers. Reduced motion shortens it (Explorer).
 */
export function Working({ lines, stages, duration, onDone }: WorkingProps) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!duration) return;
    const each = duration / lines.length;
    const timers = lines.map((_, i) => window.setTimeout(() => setStep(i + 1), each * (i + 1)));
    const done = window.setTimeout(() => onDone?.(), duration + 250);
    return () => [...timers, done].forEach(window.clearTimeout);
  }, [duration, lines, onDone]);

  return (
    <div className="xw" style={vars({ '--d': `${duration || 3600}ms` })}>
      <p className="sr-only" role="status">
        {lines[Math.min(step, lines.length - 1)]}
      </p>
      <div className="xw__panel">
        <p className="xw__caption" aria-hidden="true">
          {lines[Math.min(step, lines.length - 1)]}…
        </p>
        <ol className="xw__track" aria-hidden="true" style={vars({ '--n': stages.length })}>
          {stages.map((stage, i) => (
            <li key={stage.id} style={vars({ '--i': i })}>
              <span className="xw__node" />
              <span className="xw__name">{stage.title}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
