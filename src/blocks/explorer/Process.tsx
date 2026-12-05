import { Icon } from '../../components/Icon';
import type { ResultStage } from '../../data/explorer';
import { modulePage } from '../../data/modules';
import { vars } from './vars';

interface ProcessProps {
  stages: ResultStage[];
  priorityLabel: string;
}

function ModuleChips({ stage }: { stage: ResultStage }) {
  return (
    <ul className="xp__chips" aria-label={`Modules for ${stage.title}`}>
      {stage.modules.map((m) => (
        <li key={m.slug}>
          <a href={modulePage(m)}>{m.name}</a>
        </li>
      ))}
    </ul>
  );
}

function StageBody({ stage, priorityLabel }: { stage: ResultStage; priorityLabel: string }) {
  return (
    <>
      <p className="xp__meta">
        <span className="xp__team">{stage.team}</span>
        {stage.priority && (
          <span className="xp__flag">
            <Icon name="check" size={12} />
            {priorityLabel}
          </span>
        )}
      </p>
      <h3 className="xp__title">{stage.title}</h3>
      {stage.text.map((line) => (
        <p key={line} className="xp__text">
          {line}
        </p>
      ))}
      <ModuleChips stage={stage} />
    </>
  );
}

/**
 * The visitor's process from order to payment (design B, "timeline", chosen by score). Each stage says who does
 * it, what happens and which modules run it; stages that solve a "fix first" answer carry a flag. The stages
 * reveal in order down a line that draws itself, like an order moving through.
 */
export function Process({ stages, priorityLabel }: ProcessProps) {
  return (
    <ol className="xp xp--timeline" style={vars({ '--n': stages.length })}>
      {stages.map((stage, i) => (
        <li key={stage.id} className={`xp__step${stage.priority ? ' is-priority' : ''}`} style={vars({ '--i': i })}>
          <span className="xp__num" aria-hidden="true">
            {stage.number}
          </span>
          <div className="xp__card">
            <StageBody stage={stage} priorityLabel={priorityLabel} />
          </div>
        </li>
      ))}
    </ol>
  );
}
