import { useEffect, useState } from 'react';
import { Icon, type IconName } from '../components/Icon';
import { CX, VIEW_H, W, face, left, plates, right, tiles } from '../blocks/plates';
import { explore } from '../data/home';
import { hasPage } from '../links';
import {
  baseCapabilities,
  baseFeatured,
  byPack,
  catalogue,
  channelPortals,
  modulePage,
  moduleById,
  packs,
  premiumById,
  vendorPortal,
  type Pack,
} from '../data/modules';
import { useTabs, vars } from '../motion/hooks';
import './platform-intro.css';
import './explore.css';

interface Item {
  id: string;
  name: string;
  icon: IconName;
  body: string;
}

const capabilities = [baseFeatured, ...baseCapabilities];
const portalList = [vendorPortal, ...channelPortals];
const portalIcons: Record<string, IconName> = { vendor: 'procurement', distributor: 'distribution', dealer: 'warehouse', retailer: 'sales' };

/* Each package's featured modules (home.ts explore.packages.*.featured), with the line that says what each does. */
const items: Record<Pack, Item[]> = {
  base: explore.packages.base.featured.map((id) => {
    const module = moduleById(id);
    return { id, name: module.name, icon: module.icon, body: capabilities.find((c) => c.id === id)!.body };
  }),
  portal: explore.packages.portal.featured.map((id) => {
    const portal = portalList.find((p) => p.id === id)!;
    return { id, name: portal.name, icon: portalIcons[id], body: portal.body };
  }),
  premium: explore.packages.premium.featured.map((id) => {
    const module = moduleById(id);
    return { id, name: module.name, icon: module.icon, body: premiumById(id).body };
  }),
};

/* Top to bottom, as the plates stack; Base is picked first. */
const order: Pack[] = ['premium', 'portal', 'base'];
const BASE = 2;
const packIcons: Record<Pack, IconName> = { base: 'layers', portal: 'distribution', premium: 'rocket' };
const counts: Record<Pack, number> = {
  base: byPack('base').length,
  portal: byPack('portal').length || portalList.length,
  premium: byPack('premium').length,
};
const yOf = (key: Pack) => plates.find((p) => p.key === key)!.y;

/* Links anywhere on the page (nav, footer, mega-menu) open the matching package. */
const anchors: Record<string, Pack> = { '#modules': 'base', '#portals': 'portal', '#premium': 'premium' };

/** A featured module's own page (by its module or portal id), or null while it has none. */
const pageOf = (id: string) => {
  const entry = catalogue.find((item) => item.item.id === id);
  return entry && hasPage(modulePage(entry)) ? modulePage(entry) : null;
};

/**
 * Explore the platform as a map: the three packages are plates stacked on the shared data (blocks/plates.ts),
 * each with its tab beside it; picking one lifts its plate and lays out its featured modules as cards, each
 * saying what the module does and opening its page, with the whole package one card further. No screens here:
 * the Showcase above carries them. Chosen from three designs, 2026-12-07 (DECISIONS.md, Homepage redesign).
 */
export function Explore() {
  const { active, select, tabProps, panelProps } = useTabs(order.length, 'pack', BASE);
  const pack = order[active];
  const copy = explore.packages[pack];
  // A link elsewhere can ask for one module (data-module="tms"): its package opens and its card is marked.
  const [focus, setFocus] = useState<string | null>(null);

  // #modules, #portals and #premium scroll here (the markers below) and pick the package.
  useEffect(() => {
    const fromHash = (hash: string) => {
      if (hash in anchors) select(order.indexOf(anchors[hash]));
    };
    fromHash(window.location.hash);
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href') ?? '';
      fromHash(hash);
      if (hash in anchors) setFocus(link.dataset.module ?? null);
    };
    const onHash = () => fromHash(window.location.hash);
    document.addEventListener('click', onClick);
    window.addEventListener('hashchange', onHash);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('hashchange', onHash);
    };
  }, [select]);

  return (
    <section id="explore" className="section plat" aria-labelledby="plat-title">
      <span id="modules" className="plat__anchor" aria-hidden="true" />
      <span id="portals" className="plat__anchor" aria-hidden="true" />
      <span id="premium" className="plat__anchor" aria-hidden="true" />

      <div className="page plat__grid">
        <div className="plat__side">
          <h2 id="plat-title" className="h2" data-reveal>
            {explore.title} <span className="soft">{explore.titleSoft}</span>
          </h2>
          <div className="plat__map" data-reveal>
            <svg viewBox={`0 0 400 ${VIEW_H}`} aria-hidden="true">
              <defs>
                <linearGradient id="plat-brand" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#7a36fb" />
                  <stop offset=".5" stopColor="#0a48fd" />
                  <stop offset="1" stopColor="#03c8fd" />
                </linearGradient>
                <linearGradient id="plat-top" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#ffffff" />
                  <stop offset="1" stopColor="#edf0fb" />
                </linearGradient>
              </defs>
              {[...plates].reverse().map((p) => (
                <g key={p.key} className="intro__plate" data-tier={p.key} data-hot={p.key === pack || undefined}>
                  <polygon points={left(p.y)} className="intro__side intro__side--l" />
                  <polygon points={right(p.y)} className="intro__side intro__side--r" />
                  <polygon points={face(p.y)} fill={p.key === 'data' ? 'url(#plat-brand)' : 'url(#plat-top)'} className="intro__face" />
                  {p.key !== 'data' &&
                    tiles(p.y, Math.min(5, items[p.key].length)).map((pts, i) => <polygon key={i} points={pts} className="intro__tile" />)}
                </g>
              ))}
              <line className="plat__lead" x1={CX + W} y1={yOf(pack)} x2={400} y2={yOf(pack)} />
            </svg>
            <div className="plat__tabs" role="tablist" aria-label="Packages" aria-orientation="vertical">
              {order.map((key, i) => (
                <button key={key} type="button" className="plat__tab" {...tabProps(i)} style={vars({ '--y': `${(yOf(key) / VIEW_H) * 100}%` })}>
                  <span className="plat__tab-name">
                    <Icon name={packIcons[key]} size={18} />
                    {explore.packages[key].tab}
                  </span>
                  <span className="plat__tab-count">
                    <b className="num">{counts[key]}</b> {explore.packages[key].unit}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="plat__panel" {...panelProps}>
          <ul className="plat__cards" key={pack}>
            {items[pack].map((item, i) => {
              const page = pageOf(item.id);
              const inner = (
                <>
                  <span className="plat__icon">
                    <Icon name={item.icon} size={20} />
                  </span>
                  <b>
                    {item.name}
                    {page && <Icon name="arrow" size={14} className="plat__go" />}
                  </b>
                  <span className="plat__body">{item.body}</span>
                </>
              );
              return (
                <li key={item.id} style={vars({ '--i': i })} data-focus={item.id === focus || undefined}>
                  {page ? (
                    <a className="plat__card" href={page}>
                      {inner}
                    </a>
                  ) : (
                    <div className="plat__card">{inner}</div>
                  )}
                </li>
              );
            })}
            {copy.all && (
              <li style={vars({ '--i': items[pack].length })}>
                <a className="plat__card plat__card--all" href={hasPage(packs[pack].page) ? packs[pack].page : '/platform'}>
                  <span className="plat__icon">
                    <Icon name="layers" size={20} />
                  </span>
                  <b>
                    {copy.all.replace('{n}', String(counts[pack]))}
                    <Icon name="arrow" size={14} className="plat__go" />
                  </b>
                  <span className="plat__body">{copy.blurb}</span>
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
