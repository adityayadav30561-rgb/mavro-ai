import { Screen, type ScreenName } from '../components/Screen';
import './screen-frame.css';

interface ScreenFrameProps {
  screen: ScreenName;
  alt: string;
  /** Rendered width hint for the browser's choice of 1x / 2x file. */
  sizes?: string;
  eager?: boolean;
  /**
   * 'contained': the whole screen, framed with rounded corners and a soft shadow, sized by its container.
   * 'bleed': the screen runs off the right and bottom edges of its container, which must be position: relative,
   * clip its overflow and have a height; the frame itself takes no box (display: contents). Set --sframe-w on
   * the container to change the screen's width (default 47.5rem).
   */
  variant?: 'contained' | 'bleed';
  /** The "illustrative data" note pinned to the bottom right; null for none. */
  note?: string | null;
}

/**
 * A product screenshot (captured from prototype/ by `npm run shots`) in a frame, with the note that its data is
 * illustrative. The alt text describes what the screen shows.
 */
export function ScreenFrame({ screen, alt, sizes, eager, variant = 'contained', note = null }: ScreenFrameProps) {
  return (
    <div className="sframe" data-variant={variant}>
      <Screen
        name={screen}
        alt={alt}
        // A bleeding hero screen shows about 64vw on desktops (measured 1366: 879px, 1920: 1184px), so a 125% or 150%
        // Windows laptop gets the 1x file (about 100 kB) and only true 2x screens the 2x one (about 270 kB).
        sizes={sizes ?? (variant === 'bleed' ? '(max-width: 1023px) 94vw, 64vw' : undefined)}
        eager={eager}
        priority={eager}
        className="sframe__shot"
      />
      {note && (
        <p className="sframe__note" aria-hidden="true">
          {note}
        </p>
      )}
    </div>
  );
}
