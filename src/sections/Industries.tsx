import { useEffect } from 'react';
import { Icon, type IconName } from '../components/Icon';
import { featuredIndustries as list, industries, inSentence } from '../data/home';
import { catalogue, channelPortals, moduleById, modulePage, packs, vendorPortal, type Pack } from '../data/modules';
import { hasPage } from '../links';
import { useTabs, vars } from '../motion/hooks';
import './industries.css';

const portalList = [vendorPortal, ...channelPortals];
const portalIcons: Record<string, IconName> = { vendor: 'procurement', distributor: 'distribution', dealer: 'warehouse', retailer: 'sales' };

/** A module or portal id as a chip: its name, icon, its page, and the package Explore opens until the page exists. */
function moduleLink(id: string): { name: string; icon: IconName; pack: Pack; page: string | null } {
  const entry = catalogue.find((item) => item.item.id === id);
  const page = entry && hasPage(modulePage(entry)) ? modulePage(entry) : null;
  const portal = portalList.find((p) => p.id === id);
  if (portal) return { name: portal.name.replace(' / B2B', ''), icon: portalIcons[id], pack: 'portal', page };
  const module = moduleById(id);
  return { name: module.name, icon: module.icon, pack: module.pack, page };
}

type Industry = (typeof industries.list)[number];
/** The configured middle of an industry's order: its own stages, then how it fulfils. */
const middleOf = (i: Industry) => [...i.middle, i.fulfil];

/**
 * Industries through one lens: the order track every business shares (enquiry to order, invoice to payment)
 * with its middle configured per industry; picking an industry swaps the middle, the one-line story and the
 * modules to look at (a chip opens the module's page, or that module in Explore until the page exists).
 * #industry-<slug> links pick the industry. Chosen from three designs, 2026-12-07 (DECISIONS.md).
 */
export function Industries() {
  const { active, select, tabProps, panelProps } = useTabs(list.length, 'industry');

  useEffect(() => {
    const fromHash = (hash: string) => {
      const index = list.findIndex((item) => `#industry-${item.slug}` === hash);
      if (index >= 0) select(index);
    };
    fromHash(window.location.hash);
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="#industry-"]');
      if (link) fromHash(link.getAttribute('href') ?? '');
    };
    const onHash = () => fromHash(window.location.hash);
    document.addEventListener('click', onClick);
    window.addEventListener('hashchange', onHash);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('hashchange', onHash);
    };
  }, [select]);

  const ind = list[active];
  const mid = middleOf(ind);
  return (
    <section id="industries" className="section section--paper ind" aria-labelledby="ind-title">
      {list.map((item) => (
        <span key={item.slug} id={`industry-${item.slug}`} className="ind__anchor" aria-hidden="true" />
      ))}
      <div className="page">
        <header className="head head--center" data-reveal>
          <h2 id="ind-title" className="h2">{industries.title} <span className="mark">{industries.titleSoft}</span></h2>
          <p className="lead">{industries.lead}</p>
        </header>
        <div className="ind__chips" data-reveal>
          <div className="ind__tablist" role="tablist" aria-label="Industry">
          {list.map((x, i) => (
            <button key={x.slug} type="button" className="ind__chip" {...tabProps(i)}>
              <Icon name={x.icon} size={18} />{x.tab ?? x.name}
            </button>
          ))}
          </div>
          {hasPage(industries.all.href) && <a className="ind__chip ind__chip--all" href={industries.all.href}>All {industries.list.length}<Icon name="arrow" size={14} /></a>}
        </div>
        <div className="ind__track" data-reveal {...panelProps}>
          <ol className="ind__ends" aria-label="Shared by every industry">
            {industries.core.start.map((s) => <li key={s}>{s}</li>)}
          </ol>
          <div className="ind__zone" key={ind.slug}>
            <span className="ind__zone-label">Configured for {inSentence(ind)}</span>
            <ol>
              {mid.map((s, i) => <li key={s} style={vars({ '--i': i })}>{s}</li>)}
            </ol>
          </div>
          <ol className="ind__ends" aria-label="Shared by every industry">
            {industries.core.end.map((s) => <li key={s}>{s}</li>)}
          </ol>
        </div>
        <div className="ind__foot" key={`${ind.slug}-f`}>
          <h3>{ind.title}</h3>
          <ul className="ind__mods">
            {ind.modules.map((id) => {
              const l = moduleLink(id);
              return <li key={id}><a href={l.page ?? packs[l.pack].href} data-module={l.page ? undefined : id}><Icon name={l.icon} size={16} />{l.name}</a></li>;
            })}
          </ul>
          {hasPage(`/industries/${ind.slug}`) && <a className="more-link" href={`/industries/${ind.slug}`}>{industries.pageLink} {inSentence(ind)}<Icon name="arrow" size={14} /></a>}
        </div>
      </div>
    </section>
  );
}
