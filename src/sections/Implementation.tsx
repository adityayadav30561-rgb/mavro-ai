import { SectionHead } from '../blocks/SectionHead';
import { Timeline } from '../blocks/Timeline';
import { Icon } from '../components/Icon';
import { implementation } from '../data/home';
import { hasPage } from '../links';
import './implementation.css';

/*
 * Live in 25 to 30 days: the phased rollout as a one-month plan with the four phases in detail
 * (blocks/Timeline), then who the customer works with.
 */
export function Implementation() {
  return (
    <section id="implementation" className="section section--paper impl" aria-labelledby="impl-title">
      <div className="page">
        <SectionHead
          id="impl-title"
          title={implementation.title}
          rest={implementation.titleSoft}
          treatment="grad"
        />

        <Timeline data={implementation.plan} />

        {hasPage(implementation.more.page) && (
          <p className="impl__more">
            <a className="more-link" href={implementation.more.page}>
              {implementation.more.label}
              <Icon name="arrow" size={14} />
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
