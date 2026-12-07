import { Icon } from '../components/Icon';
import { demo } from '../data/home';
import { site } from '../data/site';
import { DemoForm } from './demo/DemoForm';
import './demo-panel.css';

/**
 * The demo request (#demo): the pitch in the page (headline, the three things a demo gives, direct contact) beside
 * the form on a paper card. Light, so the page's close never runs dark into the dark footer. The homepage's close
 * and the heart of the Contact page; every "Request a demo" button on those pages lands here (blocks/DemoLink).
 * Chosen from three designs, 2026-12-07 (DECISIONS.md, Homepage redesign).
 */
export function DemoPanel() {
  return (
    <section id="demo" className="section demo" aria-labelledby="demo-title">
      <div className="page demo__layout">
        <div className="demo__pitch" data-reveal>
          <h2 id="demo-title" className="h2 demo__title">
            {demo.title} <span className="grad-text">{demo.titleGrad}</span>
          </h2>
          <p className="lead">{demo.lead}</p>

          <ul className="demo__expect">
            {demo.expect.map((item) => (
              <li key={item.title}>
                <span className="demo__expect-icon" aria-hidden="true">
                  <Icon name={item.icon} size={20} />
                </span>
                <div>
                  <b>{item.title}</b>
                  <span>{item.body}</span>
                </div>
              </li>
            ))}
          </ul>

          <div className="demo__direct">
            <span className="demo__direct-icon" aria-hidden="true">
              <Icon name="headset" size={20} />
            </span>
            <div>
              <p>{demo.direct}</p>
              <a href={`tel:${site.contactPhone.replace(/\s/g, '')}`} className="num">
                {site.contactPhone}
              </a>
              <span aria-hidden="true"> · </span>
              <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
            </div>
          </div>
        </div>

        <DemoForm />
      </div>
    </section>
  );
}
