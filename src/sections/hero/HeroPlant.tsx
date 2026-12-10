import { useEffect, useRef } from 'react';
import { drawPlant, FPS, H, N, W } from './plant.gen.js';
import poster from '../../assets/hero/plant.webp';
import { hero } from '../../data/home';

/**
 * The hero art: a whole factory site drawn by anidoodle (source art/src/canvas-core/heroFactory.ts, brief in
 * art/brief.md, compiled to plant.gen.js by `npm run hero:art`).
 * Gate, yard, production hall, warehouse and docks, lab and office, every building wired to the office. The same pure
 * drawPlant(frame) runs here on a transparent canvas over the hero's own background, sized to the device's
 * pixels. Frame 0 is also a prerendered image: it shows before the script runs, without JavaScript, and on its
 * own for visitors who ask for reduced motion. The loop pauses while the hero is off screen or the tab hidden.
 *
 * Kept light so it never slows the page (2026-12-10): the loop starts only once the page has loaded and the main
 * thread is idle (the poster shows until then and is the same picture), the canvas is drawn at most at 1.5x the
 * screen's pixels, and it watches its own cost: on a slow device it halves its frame rate, and if a frame still
 * costs too much it stops and leaves the poster.
 */
export function HeroPlant() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0, visible = true, start = 0, frame = -1, ready = false, stopped = false;
    let step = 1, cost = 0, samples = 0, gap = 0, last = 0;
    const env = { W, H, scale: 1 };

    const size = () => {
      const r = el.getBoundingClientRect(), dpr = Math.min(1.5, window.devicePixelRatio || 1);
      el.width = Math.max(1, Math.round(r.width * dpr));
      el.height = Math.max(1, Math.round(r.height * dpr));
      env.scale = el.width / W;
      frame = -1;
    };
    const tick = (now: number) => {
      if (!start) start = now;
      // How smoothly the whole page runs: the average time between browser frames (16.7 ms at 60 fps).
      if (last) gap = gap ? gap * 0.9 + (now - last) * 0.1 : now - last;
      last = now;
      // `step` 2 draws every other frame of the loop (half the frame rate) on slow devices.
      const f = (Math.floor(((now - start) / 1000) * (FPS / step)) * step) % N;
      if (f !== frame) {
        frame = f;
        const t0 = performance.now();
        drawPlant(ctx, f, env);
        el.dataset.live = '';
        // Averages over the last frames. If drawing costs over 8 ms or the page falls under about 40 fps, halve
        // the rate; if at half rate it still costs over 10 ms or the page stays under about 45 fps, stop.
        cost = samples ? cost * 0.9 + (performance.now() - t0) * 0.1 : performance.now() - t0;
        if (++samples > 24) {
          const slow = gap > 25;
          if (step === 1 && (cost > 8 || slow)) { step = 2; samples = 0; gap = 0; }
          else if (step === 2 && (cost > 10 || gap > 22)) { stop(); return; }
        }
      }
      raf = requestAnimationFrame(tick);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (ready && !stopped && visible && !document.hidden) raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      // Not again on this visit: the poster stays.
      stopped = true;
      cancelAnimationFrame(raf);
      delete el.dataset.live;
      el.width = el.width; // clears the canvas, so only the poster shows
    };
    // Start after the page has loaded and gone idle, so loading never waits behind the drawing.
    const begin = () => {
      const go = () => { ready = true; run(); };
      if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(go, { timeout: 2500 });
      else setTimeout(go, 800);
    };
    if (document.readyState === 'complete') begin();
    else window.addEventListener('load', begin, { once: true });

    size();
    const resize = new ResizeObserver(() => size());
    resize.observe(el);
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(); });
    seen.observe(el);
    document.addEventListener('visibilitychange', run);
    run();
    return () => {
      window.removeEventListener('load', begin);
      cancelAnimationFrame(raf);
      resize.disconnect();
      seen.disconnect();
      document.removeEventListener('visibilitychange', run);
    };
  }, []);

  return (
    <div className="plant">
      {/* lowercase: React 18 passes fetchpriority through only as a plain attribute */}
      <img className="plant__poster" src={poster} alt={hero.art} width={W} height={H} {...{ fetchpriority: 'high' }} />
      <canvas ref={canvas} className="plant__canvas" aria-hidden="true" />
    </div>
  );
}
