import { Icon } from '../../components/Icon';
import { entryIcon, type ResultModule, type ResultSoon } from '../../data/explorer';
import type { ReactNode } from 'react';
import { usePhone } from './usePhone';
import { vars } from './vars';

interface ModulesProps {
  modules: ResultModule[];
  /** What the process needs that MAVRO does not do yet (user, 2026-12-05: "mark them coming soon"). */
  soon: ResultSoon[];
  /** The whole process: every module in scope, shown alike (no "Your priority" group). */
  whole?: boolean;
  labels: { priority: string; runs: string; underneath: string; whole: string; soon: string; soonLead: string; restart: string };
  /** Phones: "Start again" sits after the list, not in the bar (the bar keeps the demo button). */
  onRestart?: () => void;
}

/**
 * Coming soon: one dashed panel of rows, not links and not cards that could pass for modules; each row with what it
 * will do and the steps that need it. Of three designs (dashed cards, this panel, name chips) it scored highest
 * (docs/DECISIONS.md).
 */
function Soon({ soon, labels, start, phone }: { soon: ResultSoon[]; labels: ModulesProps['labels']; start: number; phone: boolean }) {
  if (!soon.length) return null;
  return (
    <Group title={labels.soon} count={soon.length} phone={phone} className="xm__soon">
      <p className="xm__soon-lead">{labels.soonLead}</p>
      <ul className="xm__soon-grid">
        {soon.map((s, i) => (
          <li key={s.name} className="xm__soon-item" style={vars({ '--i': start + i })}>
            <span className="xm__soon-name">{s.name}</span>
            <span className="xm__soon-text">{s.text}</span>
            <span className="xm__soon-stages">
              For: {s.stages.join(', ')}
            </span>
          </li>
        ))}
      </ul>
    </Group>
  );
}

/** A group of modules: a heading (with a count on phones) and its list. */
function Group({ title, count, phone, className, children }: { title: string; count: number; phone: boolean; className?: string; children: ReactNode }) {
  return (
    <section aria-label={title} className={className}>
      <h3 className="xm__group">
        {title}
        {phone && <span className="xm__count">{count}</span>}
      </h3>
      {children}
    </section>
  );
}

function Card({ m, i, labels, compact }: { m: ResultModule; i: number; labels: ModulesProps['labels']; compact?: boolean }) {
  return (
    <li className={`xm__card${m.priority ? ' is-priority' : ''}${compact ? ' is-compact' : ''}`} style={vars({ '--i': i })}>
      <a className="xm__link" href={m.href}>
        <span className="xm__icon" aria-hidden="true">
          <Icon name={entryIcon(m.entry)} size={20} />
        </span>
        <span className="xm__body">
          <span className="xm__name">
            {m.entry.name}
            {m.priority && <span className="xm__flag">{labels.priority}</span>}
          </span>
          <span className="xm__summary">{m.entry.summary}</span>
          {!compact && (
            <span className="xm__runs">
              {m.underneath ? labels.underneath : `${labels.runs}: ${m.stages.join(', ')}`}
            </span>
          )}
        </span>
        <Icon name="arrow" size={16} className="xm__arrow" />
      </a>
    </li>
  );
}

/**
 * The modules the process uses (design B, "priority", chosen by score): what solves the visitor's "fix first"
 * answers on top, then the rest of the process, then what runs underneath every step, then what is coming soon.
 * Each opens its module page. Phones get two-column tiles (icon and name) and coming-soon chips: of three phone
 * designs (tiles, compact rows, folding groups) the shortest that keeps everything in view (docs/DECISIONS.md).
 */
export function Modules({ modules, soon, whole, labels, onRestart }: ModulesProps) {
  const phone = usePhone();
  const groups = whole
    ? [
        { title: labels.whole, items: modules.filter((m) => !m.underneath), wide: false, compact: false },
        { title: labels.underneath, items: modules.filter((m) => m.underneath), wide: false, compact: false },
      ]
    : [
        { title: labels.priority, items: modules.filter((m) => m.priority), wide: true, compact: false },
        { title: 'Also in your process', items: modules.filter((m) => !m.priority && !m.underneath), wide: false, compact: true },
        { title: labels.underneath, items: modules.filter((m) => m.underneath), wide: false, compact: true },
      ];
  let n = 0;
  return (
    <div className={`xm${phone ? ' xm--phone' : ''}`}>
      {groups
        .filter((g) => g.items.length)
        .map((g) => (
          <Group key={g.title} title={g.title} count={g.items.length} phone={phone}>
            <ul className={`xm__grid${g.wide ? ' xm__grid--wide' : ''}`}>
              {g.items.map((m) => (
                <Card key={m.entry.slug} m={m} i={n++} labels={labels} compact={g.compact} />
              ))}
            </ul>
          </Group>
        ))}
      <Soon soon={soon} labels={labels} start={modules.length} phone={phone} />
      {phone && onRestart && (
        <button type="button" className="btn btn--ghost xm__restart" onClick={onRestart}>
          {labels.restart}
        </button>
      )}
    </div>
  );
}
