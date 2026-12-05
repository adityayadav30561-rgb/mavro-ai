import { Icon } from '../../components/Icon';
import { entryIcon, type ResultModule } from '../../data/explorer';
import { vars } from './vars';

interface ModulesProps {
  modules: ResultModule[];
  /** The whole process: every module in scope, shown alike (no "Your priority" group). */
  whole?: boolean;
  labels: { priority: string; runs: string; underneath: string; whole: string };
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
 * answers on top, then the rest of the process, then what runs underneath every step. Each opens its module page.
 */
export function Modules({ modules, whole, labels }: ModulesProps) {
  if (whole) {
    const main = modules.filter((m) => !m.underneath);
    const under = modules.filter((m) => m.underneath);
    return (
      <div className="xm">
        <section aria-label={labels.whole}>
          <h3 className="xm__group">{labels.whole}</h3>
          <ul className="xm__grid">{main.map((m, i) => <Card key={m.entry.slug} m={m} i={i} labels={labels} />)}</ul>
        </section>
        {under.length > 0 && (
          <section aria-label={labels.underneath}>
            <h3 className="xm__group">{labels.underneath}</h3>
            <ul className="xm__grid">{under.map((m, i) => <Card key={m.entry.slug} m={m} i={i + main.length} labels={labels} />)}</ul>
          </section>
        )}
      </div>
    );
  }

  const first = modules.filter((m) => m.priority);
  const rest = modules.filter((m) => !m.priority && !m.underneath);
  const under = modules.filter((m) => m.underneath);
  return (
    <div className="xm">
      {first.length > 0 && (
        <section aria-label={labels.priority}>
          <h3 className="xm__group">{labels.priority}</h3>
          <ul className="xm__grid xm__grid--wide">{first.map((m, i) => <Card key={m.entry.slug} m={m} i={i} labels={labels} />)}</ul>
        </section>
      )}
      <section aria-label="Also in your process">
        <h3 className="xm__group">Also in your process</h3>
        <ul className="xm__grid">{rest.map((m, i) => <Card key={m.entry.slug} m={m} i={i + first.length} labels={labels} compact />)}</ul>
      </section>
      {under.length > 0 && (
        <section aria-label={labels.underneath}>
          <h3 className="xm__group">{labels.underneath}</h3>
          <ul className="xm__grid">{under.map((m, i) => <Card key={m.entry.slug} m={m} i={i + first.length + rest.length} labels={labels} compact />)}</ul>
        </section>
      )}
    </div>
  );
}
