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
        {/* The page name for search and screen readers; the question on screen is the visible heading (no eyebrow labels: DECISIONS.md). */}
        <h1 className="sr-only">{copy.eyebrow}</h1>
        <Explorer />
      </div>
    </section>
  );
}
