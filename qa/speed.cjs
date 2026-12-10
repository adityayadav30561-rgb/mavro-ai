// Speed check for ten representative pages (docs/SPEED-PLAN.md, Phase 5): time to first byte, first paint, largest
// paint (LCP), load, script and image bytes, files, and sections still blank after scrolling. Fails (exit 1) when a
// page breaks the budget below.
//
//   node qa/speed.cjs                          # the live site, https://mavro.tech
//   node qa/speed.cjs http://localhost:5181    # a preview (npm run build && npx vite preview)
//   SLOW=1 node qa/speed.cjs                   # also a mid-range phone: 4x slower CPU, 4G-like network
//
// Network times depend on where this runs; compare runs from the same place.
const { chromium } = require('playwright');

const base = (process.argv[2] || 'https://mavro.tech').replace(/\/$/, '');
const pages = [
  '/',
  '/explore',
  '/platform',
  '/industries',
  '/industries/printing-packaging',
  '/modules/asset-management',
  '/modules/order-to-cash',
  '/blog',
  '/contact',
  '/erp-software/kolkata',
];

// Budget per page. Bytes are what crosses the network (compressed).
const budget = {
  desktop: { lcp: 1500, scriptKB: 200, firstScreenImageKB: 400 },
  phone: { lcp: 2500, scriptKB: 200, firstScreenImageKB: 250 },
};

const devices = [
  { name: 'desktop', viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1.25 },
  ...(process.env.SLOW
    ? [{ name: 'phone', viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, slow: true }]
    : []),
];

(async () => {
  const browser = await chromium.launch();
  const failures = [];
  for (const device of devices) {
    console.log(`\n${device.name}${device.slow ? ' (4x CPU, 4G)' : ''}`);
    console.log('page'.padEnd(34), 'ttfb  fcp   lcp   load  script  img(1st)  files  blank');
    for (const path of pages) {
      const ctx = await browser.newContext({
        viewport: device.viewport,
        deviceScaleFactor: device.deviceScaleFactor,
        isMobile: device.isMobile,
        hasTouch: device.hasTouch,
      });
      const page = await ctx.newPage();
      if (device.slow) {
        const cdp = await ctx.newCDPSession(page);
        await cdp.send('Network.enable');
        await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 70, downloadThroughput: 1.5e6, uploadThroughput: 7.5e5 });
        await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
      }
      await page.addInitScript(() => {
        window.__lcp = 0;
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) window.__lcp = entry.startTime;
        }).observe({ type: 'largest-contentful-paint', buffered: true });
      });
      let files = 0;
      page.on('requestfinished', () => files++);
      const start = Date.now();
      const response = await page.goto(base + path, { waitUntil: 'load', timeout: 90000 });
      const load = Date.now() - start;
      await page.waitForTimeout(300);
      const m = await page.evaluate(() => {
        const nav = performance.getEntriesByType('navigation')[0];
        const fcp = performance.getEntriesByName('first-contentful-paint')[0];
        const res = performance.getEntriesByType('resource');
        const kb = (list) => Math.round(list.reduce((s, r) => s + (r.transferSize || r.encodedBodySize || 0), 0) / 1024);
        const fold = innerHeight;
        const firstScreen = new Set(
          [...document.images].filter((img) => img.getBoundingClientRect().top < fold && img.currentSrc).map((img) => img.currentSrc),
        );
        return {
          ttfb: Math.round(nav.responseStart),
          fcp: Math.round(fcp ? fcp.startTime : 0),
          lcp: Math.round(window.__lcp),
          script: kb(res.filter((r) => r.initiatorType === 'script' || /\.js(\?|$)/.test(r.name))),
          img: kb(res.filter((r) => firstScreen.has(r.name))),
        };
      });
      // Scroll the whole page: no section may stay blank.
      const height = await page.evaluate(() => document.body.scrollHeight);
      for (let y = 0; y < height; y += 600) {
        await page.mouse.wheel(0, 600);
        await page.waitForTimeout(60);
      }
      await page.waitForTimeout(400);
      const blank = await page.evaluate(() => document.querySelectorAll('[data-reveal]:not([data-in])').length);
      const b = budget[device.name];
      const over = [
        response.status() !== 200 && `status ${response.status()}`,
        m.lcp > b.lcp && `LCP ${m.lcp} > ${b.lcp}`,
        m.script > b.scriptKB && `script ${m.script} KB > ${b.scriptKB}`,
        m.img > b.firstScreenImageKB && `first-screen images ${m.img} KB > ${b.firstScreenImageKB}`,
        blank > 0 && `${blank} sections blank`,
      ].filter(Boolean);
      if (over.length) failures.push(`${device.name} ${path}: ${over.join(', ')}`);
      console.log(
        path.padEnd(34),
        String(m.ttfb).padEnd(5),
        String(m.fcp).padEnd(5),
        String(m.lcp).padEnd(5),
        String(load).padEnd(5),
        `${m.script} KB`.padEnd(7),
        `${m.img} KB`.padEnd(9),
        String(files).padEnd(6),
        blank,
        over.length ? '  OVER' : '',
      );
      await ctx.close();
    }
  }
  await browser.close();
  if (failures.length) {
    console.log(`\nspeed: ${failures.length} over budget\n  ${failures.join('\n  ')}`);
    process.exit(1);
  }
  console.log('\nspeed: every page within budget');
})();
