import { Icon } from '../../components/Icon';
import { connect } from '../../data/home';
import './stack.css';

/** ERP Connect drawn top to bottom (the homepage section on phones): ERPs, the database, the app, the users; packets run the wires. */
export function Stack({ rule = true }: { rule?: boolean }) {
  return (
    <figure className="cs" data-live>
      <ul className="cs__erps">
        {connect.systems.map((s) => (
          <li key={s.name}>
            <b>{s.name}</b>
            <span>{s.detail}</span>
          </li>
        ))}
      </ul>
      <Wire label={connect.external.label} note={connect.external.note} both />
      <div className="cs__node cs__node--db">
        <span className="cs__icon"><Icon name="database" size={20} /></span>
        <span><b>{connect.broker.name}</b><em>{connect.broker.role}</em></span>
      </div>
      <Wire label={connect.internal.label} note={connect.internal.note} both />
      <div className="cs__node">
        <span className="cs__icon"><Icon name="phone" size={20} /></span>
        <span><b>{connect.app.name}</b><em>{connect.app.role}</em></span>
      </div>
      <Wire />
      <ul className="cs__users">
        {connect.users.groups.map((g) => (
          <li key={g}><Icon name="people" size={16} />{g}</li>
        ))}
      </ul>
      {rule && (
        <figcaption className="cs__rule">
          <span aria-hidden="true">✕</span>
          <p><b>{connect.rule}.</b> {connect.ruleBody}</p>
        </figcaption>
      )}
    </figure>
  );
}

function Wire({ label, note, both }: { label?: string; note?: string; both?: boolean }) {
  return (
    <div className="cs__wire" aria-hidden="true">
      <span className="cs__line"><i /><>{both && <i className="cs__back" />}</></span>
      {label && <span className="cs__label"><b>{label}</b> {note}</span>}
    </div>
  );
}
