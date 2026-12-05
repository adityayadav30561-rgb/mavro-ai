import { Explorer } from '../blocks/explorer/Explorer';
import { explorerPage as copy } from '../data/explorer';

/**
 * Explore the modules (/explore): the header's and the hero's main button land here. A full page so it has its own
 * address (shareable, back button, search), with the explorer straight away: no hero to scroll past.
 */
export function Page() {
  return (
    <section className="section explore-page">
      <div className="page">
        <h1 className="eyebrow explore-page__eyebrow">{copy.eyebrow}</h1>
        <Explorer />
      </div>
    </section>
  );
}
