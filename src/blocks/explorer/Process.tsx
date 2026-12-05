import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Icon } from '../../components/Icon';
import type { ResultStage } from '../../data/explorer';
import { modulePage } from '../../data/modules';
import { vars } from './vars';

interface ProcessProps {
  stages: ResultStage[];
  priorityLabel: string;
  soonLabel: string;
}

/* useLayoutEffect warns during the server render; the process only renders in the browser, but stay quiet. */
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Stages per row of the snake: 4 on desktops, 3 on tablets, 3 stations on phones. `phone` is true below 768px, where
 * each stage is a station (its number on the line, its title under it) rather than a card.
 */
const tapHint = 'Tap a step to see its details and modules';

function usePhone() {
  const pick = () => typeof window !== 'undefined' && window.innerWidth < 768;
  const [phone, setPhone] = useState(pick);
  useEffect(() => {
    const update = () => setPhone(pick());
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return phone;
}

function useColumns() {
  const pick = () => (typeof window === 'undefined' || window.innerWidth >= 1024 ? 4 : 3);
  const [cols, setCols] = useState(pick);
  useEffect(() => {
    const update = () => setCols(pick());
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return cols;
}

/** Where stage i sits: rows alternate direction, so the order runs left to right, bends, then right to left. */
const cell = (i: number, cols: number) => {
  const row = Math.floor(i / cols);
  const pos = i % cols;
  return { row: row + 1, col: row % 2 === 0 ? pos + 1 : cols - pos };
};

/**
 * The snake's line, drawn through the centre of each stage's anchor (its number) in order: straight along a row,
 * then a rounded bend outside the row's last stage down to the next row.
 */
function snakePath(points: { x: number; y: number }[], edges: { left: number; right: number }, bend: number) {
  if (points.length < 2) return '';
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    if (Math.abs(b.y - a.y) < 4) {
      d += ` L ${b.x} ${b.y}`;
      continue;
    }
    const right = a.x > (edges.left + edges.right) / 2;
    const bx = right ? edges.right + bend : edges.left - bend;
    const r = Math.min(18, (b.y - a.y) / 2, bend);
    const s = right ? 1 : -1;
    const sweep = right ? 1 : 0;
    d += ` L ${bx - r * s} ${a.y} A ${r} ${r} 0 0 ${sweep} ${bx} ${a.y + r} L ${bx} ${b.y - r} A ${r} ${r} 0 0 ${sweep} ${bx - r * s} ${b.y} L ${b.x} ${b.y}`;
  }
  return d;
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

/** What this step needs that MAVRO does not do yet: muted chips, never links (user, 2026-12-05). */
function SoonChips({ stage, label }: { stage: ResultStage; label: string }) {
  if (!stage.soon.length) return null;
  return (
    <div className="xp__soon">
      <p className="xp__soon-label">{label}</p>
      <ul className="xp__soon-list">
        {stage.soon.map((s) => (
          <li key={s.name} title={s.text}>
            {s.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Flag({ label }: { label: string }) {
  return (
    <span className="xp__flag">
      <Icon name="check" size={12} />
      {label}
    </span>
  );
}

function Detail({ stage, priorityLabel, soonLabel, id }: { stage: ResultStage; priorityLabel: string; soonLabel: string; id: string }) {
  return (
    <div className="xs__detail" id={id} aria-live="polite" key={stage.id}>
      <p className="xs__detail-num" aria-hidden="true">
        {stage.number}
      </p>
      <div className="xs__detail-body">
        <h3 className="xp__title">{stage.title}</h3>
        <p className="xp__meta">
          <span className="xp__team">{stage.team}</span>
          {stage.priority && <Flag label={priorityLabel} />}
        </p>
        {stage.text.map((line) => (
          <p key={line} className="xp__text">
            {line}
          </p>
        ))}
        <ModuleChips stage={stage} />
        <SoonChips stage={stage} label={soonLabel} />
      </div>
    </div>
  );
}

/**
 * The visitor's process from order to payment as a snake (user, 2026-12-05: "a horizontal row moves from left to
 * right, and then bends back, and then moves back in the next row"), so the whole process fits one screen. Compact
 * cards sit on a line that draws itself through them in order; hovering, focusing or clicking a card shows its full
 * text and modules in the panel beside the snake (below it on narrower screens). Of three designs, the user chose
 * this one (docs/DECISIONS.md). Stages that solve a "fix first" answer carry a flag.
 */
export function Process({ stages, priorityLabel, soonLabel }: ProcessProps) {
  const cols = useColumns();
  const board = useRef<HTMLDivElement>(null);
  const [path, setPath] = useState('');
  const [size, setSize] = useState({ w: 0, h: 0 });
  const first = stages.find((s) => s.priority) ?? stages[0];
  const [selected, setSelected] = useState(first.id);
  const current = stages.find((s) => s.id === selected) ?? first;
  const detailId = 'xs-detail';
  const phone = usePhone();
  // Phones: a tapped step's details slide up from the bottom (user, 2026-12-05).
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const close = () => {
    setOpen(false);
    opener.current?.focus();
  };
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    const html = document.documentElement;
    const before = html.style.overflow;
    html.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      html.style.overflow = before;
    };
  }, [open]);
  useEffect(() => {
    if (!phone) setOpen(false);
  }, [phone]);

  useIsoLayoutEffect(() => {
    const el = board.current;
    if (!el) return;
    const measure = () => {
      const box = el.getBoundingClientRect();
      const anchors = [...el.querySelectorAll<HTMLElement>('[data-anchor]')];
      const items = [...el.querySelectorAll<HTMLElement>('.xs__item')];
      if (!anchors.length) return;
      const points = anchors.map((a) => {
        const r = a.getBoundingClientRect();
        return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 };
      });
      const lefts = items.map((it) => it.getBoundingClientRect().left - box.left);
      const rights = items.map((it) => it.getBoundingClientRect().right - box.left);
      // The bend runs in the board's side padding, outside the cards.
      const bend = parseFloat(getComputedStyle(el).paddingLeft) * 0.7 || 16;
      setSize({ w: box.width, h: box.height });
      setPath(snakePath(points, { left: Math.min(...lefts), right: Math.max(...rights) }, bend));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [cols, stages]);

  return (
    <div className={`xs${phone ? ' xs--phone' : ''}`} style={vars({ '--n': stages.length })}>
      <div className="xs__board" ref={board} style={vars({ '--cols': cols })}>
        <svg className="xs__line" width={size.w} height={size.h} viewBox={`0 0 ${size.w || 1} ${size.h || 1}`} aria-hidden="true">
          <path className="xs__track" d={path} />
          <path className="xs__draw" d={path} pathLength={1} />
        </svg>
        <ol className="xs__grid">
          {stages.map((stage, i) => {
            const { row, col } = cell(i, cols);
            const style = { ...vars({ '--i': i }), gridRow: row, gridColumn: col };
            const cls = `xs__item${stage.priority ? ' is-priority' : ''}${stage.id === current.id && (!phone || open) ? ' is-selected' : ''}`;
            const head = (
              <>
                <span className="xs__num" aria-hidden="true" data-anchor={phone ? '' : undefined}>
                  {stage.number}
                </span>
                <span className="xs__title">{stage.title}</span>
                <span className="xs__team">{stage.team}</span>
                {stage.priority && <Flag label={priorityLabel} />}
              </>
            );
            return (
              <li key={stage.id} className={cls} style={style}>
                <button
                  type="button"
                  className="xs__card"
                  data-anchor={phone ? undefined : ''}
                  aria-pressed={phone ? undefined : stage.id === current.id}
                  aria-haspopup={phone ? 'dialog' : undefined}
                  aria-controls={phone ? undefined : detailId}
                  onClick={(e) => {
                    setSelected(stage.id);
                    if (phone) {
                      opener.current = e.currentTarget;
                      setOpen(true);
                    }
                  }}
                  onMouseEnter={() => !phone && setSelected(stage.id)}
                  onFocus={() => !phone && setSelected(stage.id)}
                >
                  {head}
                  <span className="xs__count">
                    {stage.modules.length} {stage.modules.length === 1 ? 'module' : 'modules'}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      {phone && (
        <p className="xs__key">
          {stages.some((s) => s.priority) && (
            <>
              <span className="xs__key-dot" aria-hidden="true" /> {priorityLabel} ·{' '}
            </>
          )}
          {tapHint}
        </p>
      )}
      {!phone && <Detail stage={current} priorityLabel={priorityLabel} soonLabel={soonLabel} id={detailId} />}
      {phone && open && (
        <>
          <div className="xs__backdrop" onClick={close} aria-hidden="true" />
          <div className="xs__sheet" role="dialog" aria-modal="true" aria-label={current.title}>
            <button type="button" className="xs__sheet-close" ref={closeRef} onClick={close} aria-label="Close">
              <Icon name="cross" size={18} />
            </button>
            <Detail stage={current} priorityLabel={priorityLabel} soonLabel={soonLabel} id={detailId} />
          </div>
        </>
      )}
    </div>
  );
}
