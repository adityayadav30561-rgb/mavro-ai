import { Icon } from '../components/Icon';
import { connect } from '../data/home';
import { hasPage } from '../links';
import { vars } from '../motion/hooks';
import { Stack } from './connect/Stack';
import './connect.css';

const ys = [62, 152, 242, 332];
const erpPath = (y: number) => `M232 ${y} C330 ${y} 330 210 432 210`;
const userYs = [110, 210, 310];
const userPath = (y: number) => `M908 210 C950 210 950 ${y} 990 ${y}`;

/**
 * ERP Connect (connectivity deck): every ERP converges on the MAVRO Database, the app works only from it and
 * serves office, plant and field; the line the app never takes (straight to the ERP) is drawn dashed and crossed
 * out. Packets run the wires while the section is on screen. Below, the deck's five benefits as one quiet row.
 * On phones the same architecture runs top to bottom (connect/Stack). One of the page's two dark bands.
 * Chosen from three designs, 2026-12-07 (DECISIONS.md, Homepage redesign).
 */
export function Connect() {
  return (
    <section id="connect" className="section section--night ca" aria-labelledby="cx-title">
      <div className="ca__glow" aria-hidden="true" />
      <div className="page">
        <header className="head head--center" data-reveal>
          <h2 id="cx-title" className="h2">
            {connect.title} <span className="grad-text">{connect.titleSoft}</span>
          </h2>
        </header>

        <figure className="ca__map" data-reveal data-live>
          <svg viewBox="0 0 1120 410" role="img" aria-label="Every ERP syncs two ways with the MAVRO Database; the MAVRO App works only from that database and serves office, plant and field users. The app never calls an ERP directly.">
            <defs>
              <linearGradient id="ca-g" x1="0" x2="1"><stop offset="0" stopColor="#7a36fb" /><stop offset=".55" stopColor="#0a48fd" /><stop offset="1" stopColor="#03c8fd" /></linearGradient>
              <radialGradient id="ca-core"><stop offset="0" stopColor="#0a48fd" stopOpacity=".55" /><stop offset="1" stopColor="#0a48fd" stopOpacity="0" /></radialGradient>
            </defs>
            {/* the line that does not exist: app straight to the ERP */}
            <path className="ca__nope" d="M232 50 C420 -30 760 -20 830 150" />
            <g className="ca__nope-mark" transform="translate(560 6)">
              <circle r="13" /><path d="M-4.5 -4.5 4.5 4.5M4.5 -4.5 -4.5 4.5" />
            </g>
            <text className="ca__nope-text" x="584" y="11">{connect.rule}</text>

            {ys.map((y) => <path key={y} className="ca__wire" d={erpPath(y)} />)}
            <path className="ca__wire" d="M632 210 L748 210" />
            {userYs.map((y) => <path key={y} className="ca__wire" d={userPath(y)} />)}

            <circle cx="532" cy="210" r="170" fill="url(#ca-core)" />
            {connect.systems.map((s, i) => (
              <g key={s.name} transform={`translate(0 ${ys[i] - 36})`}>
                <rect className="ca__erp" width="232" height="72" rx="14" />
                <text className="ca__name" x="20" y="32">{s.name}</text>
                <text className="ca__detail" x="20" y="53">{s.detail}</text>
              </g>
            ))}
            <text className="ca__wire-label" x="338" y="196" textAnchor="middle">{connect.external.label}</text>
            <text className="ca__wire-note" x="338" y="232" textAnchor="middle">{connect.external.note}</text>

            <g transform="translate(432 120)">
              <rect className="ca__core" width="200" height="180" rx="24" />
              <rect x="76" y="26" width="48" height="48" rx="14" fill="url(#ca-g)" />
              <path className="ca__db-icon" d="M88 42c0-3 5.4-5.5 12-5.5s12 2.5 12 5.5-5.4 5.5-12 5.5S88 45 88 42Zm0 0v16c0 3 5.4 5.5 12 5.5s12-2.5 12-5.5V42m-24 8c0 3 5.4 5.5 12 5.5s12-2.5 12-5.5" />
              <text className="ca__core-name" x="100" y="108" textAnchor="middle">{connect.broker.name}</text>
              <text className="ca__core-role" x="100" y="132" textAnchor="middle">{connect.broker.role.toUpperCase()}</text>
            </g>
            <text className="ca__wire-label" x="690" y="196" textAnchor="middle">{connect.internal.label}</text>
            <text className="ca__wire-note" x="690" y="232" textAnchor="middle">{connect.internal.note}</text>

            <g transform="translate(748 150)">
              <rect className="ca__app" width="160" height="120" rx="20" />
              <text className="ca__core-name" x="80" y="56" textAnchor="middle">{connect.app.name}</text>
              <text className="ca__core-role" x="80" y="80" textAnchor="middle">{connect.app.role.toUpperCase()}</text>
            </g>
            {connect.users.groups.map((g, i) => (
              <g key={g} transform={`translate(990 ${userYs[i] - 22})`}>
                <rect className="ca__user" width="130" height="44" rx="22" />
                <text className="ca__user-text" x="65" y="28" textAnchor="middle">{g}</text>
              </g>
            ))}
            {ys.map((y, i) => (
              <circle key={`p${y}`} className="ca__pulse" r="4" style={vars({ '--path': `path('${erpPath(y)}')`, '--i': i })} />
            ))}
            {ys.map((y, i) => (
              <circle key={`b${y}`} className="ca__pulse ca__pulse--back" r="3.5" style={vars({ '--path': `path('${erpPath(y)}')`, '--i': i })} />
            ))}
            <circle className="ca__pulse" r="4" style={vars({ '--path': "path('M632 210 L748 210')", '--i': 2 })} />
            {userYs.map((y, i) => (
              <circle key={`u${y}`} className="ca__pulse" r="3.5" style={vars({ '--path': `path('${userPath(y)}')`, '--i': i + 1 })} />
            ))}
          </svg>
          <div className="ca__phone"><Stack /></div>
        </figure>

        <ul className="ca__benefits">
          {connect.benefits.map((b, i) => (
            <li key={b.title} data-reveal style={vars({ '--i': i })}>
              <Icon name={b.icon} size={20} />
              <b>{b.title}</b>
              <p>{b.body}</p>
            </li>
          ))}
        </ul>
        {hasPage(connect.more.page) && (
          <p className="ca__more">
            <a className="more-link" href={connect.more.page}>{connect.more.label}<Icon name="arrow" size={14} /></a>
          </p>
        )}
      </div>
    </section>
  );
}
