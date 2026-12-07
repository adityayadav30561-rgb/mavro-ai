import type { ComponentType } from 'react';
import './lab.css';

/*
 * Dev-only design lab (route /_lab, never built for production): renders the three candidate designs of one
 * homepage section, one under the other, for the three-designs-then-score rule (CLAUDE.md).
 * Open /_lab?s=<section>; each candidate lives in src/lab/<section>/{A,B,C}.tsx and is deleted once scored.
 */
type Mod = { default: ComponentType; name: string };
const mods = import.meta.glob<Mod>('./*/[ABC].tsx', { eager: true });

export function Page() {
  const s = typeof window === 'undefined' ? '' : new URLSearchParams(window.location.search).get('s') ?? '';
  const sections = [...new Set(Object.keys(mods).map((k) => k.split('/')[1]))];
  const only = typeof window === 'undefined' ? null : new URLSearchParams(window.location.search).get('v');
  const list = Object.entries(mods)
    .filter(([k]) => k.split('/')[1] === s)
    .filter(([k]) => !only || k.endsWith(`/${only}.tsx`))
    .sort(([a], [b]) => a.localeCompare(b));
  if (!list.length)
    return (
      <div className="page lab__index">
        <h1 className="h2">Design lab</h1>
        <ul>
          {sections.map((x) => (
            <li key={x}>
              <a href={`/_lab?s=${x}`}>{x}</a>
            </li>
          ))}
        </ul>
      </div>
    );
  return (
    <>
      {list.map(([k, m]) => {
        const v = k.split('/')[2].replace('.tsx', '');
        const C = m.default;
        return (
          <div key={k} className="lab__variant" data-variant={v}>
            <p className="lab__tag">
              {v} · {m.name}
            </p>
            <C />
          </div>
        );
      })}
    </>
  );
}
