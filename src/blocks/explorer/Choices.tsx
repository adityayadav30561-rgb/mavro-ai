import { useRef } from 'react';
import { Icon, type IconName } from '../../components/Icon';
import { vars } from './vars';

export interface ChoiceItem {
  id: string;
  label: string;
  note?: string;
  icon: IconName;
  /** Shown but not selectable ("Coming soon"). */
  disabled?: string;
}

interface ChoicesProps {
  /** Group name: radio and checkbox inputs share it. */
  name: string;
  legend: string;
  items: ChoiceItem[];
  selected: string[];
  /** One answer (the industry) instead of several. */
  single?: boolean;
  onChange: (selected: string[]) => void;
  /**
   * Single-answer questions only: called when an option is clicked or tapped (also the one already chosen), so the
   * explorer can move on by itself (user, 2026-12-05). Not for the keyboard: arrow keys select as they move between
   * options, so keyboard users go on with Next.
   */
  onPick?: (id: string) => void;
}

/**
 * A step of the explorer (design A, "cards", chosen by score: docs/DECISIONS.md): real checkboxes (or radios)
 * dressed as tiles, so the keyboard, screen readers and the browser's own form behaviour all work. Each tile
 * staggers in; a tick draws itself when chosen.
 */
export function Choices({ name, legend, items, selected, single, onChange, onPick }: ChoicesProps) {
  const pointer = useRef(false);
  const toggle = (id: string) => {
    if (single) return onChange([id]);
    onChange(selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id]);
  };
  return (
    <fieldset className="xc">
      <legend className="sr-only">{legend}</legend>
      {items.map((item, i) => {
        const on = selected.includes(item.id);
        return (
          <label
            key={item.id}
            onPointerDown={() => (pointer.current = true)}
            className={`xc__item${on ? ' is-on' : ''}${item.disabled ? ' is-off' : ''}`}
            style={vars({ '--i': i })}
          >
            <input
              className="xc__input"
              type={single ? 'radio' : 'checkbox'}
              name={name}
              value={item.id}
              checked={on}
              disabled={!!item.disabled}
              onChange={() => toggle(item.id)}
              onClick={() => {
                if (single && onPick && pointer.current) onPick(item.id);
                pointer.current = false;
              }}
            />
            <span className="xc__icon" aria-hidden="true">
              <Icon name={item.icon} size={22} />
            </span>
            <span className="xc__text">
              <span className="xc__label">{item.label}</span>
              {item.note && <span className="xc__note">{item.note}</span>}
              {item.disabled && <span className="xc__soon">{item.disabled}</span>}
            </span>
            <span className="xc__tick" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="14" height="14">
                <path d="M5 12.5l4.2 4.2L19 7" />
              </svg>
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}
