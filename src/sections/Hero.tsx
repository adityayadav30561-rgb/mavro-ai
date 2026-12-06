import { useEffect, useState } from 'react';
import { Icon } from '../components/Icon';
import { ClientBand } from '../blocks/ClientBand';
import { hero } from '../data/home';
import { cta } from '../data/site';
import { vars } from '../motion/hooks';
import { HeroPlant } from './hero/HeroPlant';
import './hero.css';

export function Hero() {
  // DESIGN LAB (temporary, dev server only): ?hero=a|b|c shows a factory option (stills in public/_lab, from art/out)
  const [v, setV] = useState('');
  useEffect(() => {
    if (import.meta.env.DEV) setV((new URLSearchParams(location.search).get('hero') ?? '').toLowerCase());
  }, []);
  return (
    <section id="top" className="hero" aria-labelledby="hero-title" data-v={v || undefined}>
      <div className="hero__bg" aria-hidden="true" />

      <div className="page hero__grid">
        <div className="hero__copy">
          <h1 id="hero-title" className="display hero__title hero__in" style={vars({ '--i': 1 })}>
            {hero.title[0]} <span className="grad-text">{hero.title[1]}</span>
          </h1>
          <p className="lead hero__lead hero__in" style={vars({ '--i': 2 })}>
            {hero.lead}
          </p>
          <div className="hero__actions hero__in" style={vars({ '--i': 3 })}>
            <a className="btn btn--primary" href={cta.explore.href}>
              {cta.explore.label}
              <Icon name="arrow" size={16} className="btn__arrow" />
            </a>
            <a className="btn btn--ghost" href={cta.primary.href}>
              {cta.primary.label}
            </a>
          </div>
          <ul className="hero__proof hero__in" style={vars({ '--i': 4 })} aria-label="Why teams choose MAVRO">
            {hero.proof.map((item) => (
              <li key={item.text}>
                <span className="hero__proof-icon">
                  <Icon name={item.icon} size={16} />
                </span>
                {item.text}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__stage hero__in" style={vars({ '--i': 2 })}>
          {v ? <img className="hero__lab" src={`/_lab/${v.toUpperCase()}.png`} alt="" /> : <HeroPlant />}
        </div>
      </div>

      <ClientBand />
    </section>
  );
}
