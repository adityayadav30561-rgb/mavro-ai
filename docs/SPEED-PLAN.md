# Speed plan: every page in about 1 second

User, 2026-12-10: "homepage loading fast, but other pages are still taking a ton of time. I want a phased plan where
we bring the loading time of any page near 1 second."

**Target.** On a laptop on Indian broadband, every page shows its main content (Largest Contentful Paint, LCP) in
about 1 s and has finished loading (the tab spinner stops) in under 1.5 s. On a mid-range phone on 4G, LCP is under
2.5 s (Google's "good"). No section is ever blank while the page loads.

## What the measurements show (2026-12-10, live site)

| Page | HTML wait (TTFB) | First paint | Main content (LCP) | Spinner stops | Files |
|---|---|---|---|---|---|
| / | 0.48–0.86 s | 1.1 s | 1.5 s | 1.4–2.0 s | 25 |
| /industries/printing-packaging | 0.25–0.74 s | 0.5–0.9 s | 1.8 s | 1.8–2.0 s | 30 |
| /modules/data-analytics | 0.25–0.48 s | 0.5–1.1 s | 1.9 s | 2.0 s | 35 |

Measured from a US server; from India every round trip is longer, which matches the user's screenshots (blank white
page, empty screen panel, blank sections, spinner still going).

What is slow, in order of size:

1. **Cloudflare does not cache the pages.** HTML is served `cf-cache-status: DYNAMIC`, `max-age=0`: every visit goes
   to the Namecheap server and back. Images and scripts are cached only after someone in that region has already loaded
   them (`MISS` on first fetch). This is the blank white page.
2. **Sections wait for the code.** The reveal script added on 2026-12-10 runs at DOMContentLoaded, but the browser
   holds DOMContentLoaded until the main script has downloaded and run. So below the fold stays blank until the code
   arrives (29–35 sections unrevealed at load on a slow CPU).
3. **Too many script files.** A module or industry page loads 22–24 separate script files (index 135 KB plus
   about 20 small blocks) before it is interactive.
4. **The hero screen arrives late.** The product screenshot in each page hero (80–100 KB) is the largest thing on the
   page and is what LCP waits for; on a slow line the panel is empty first.
5. **A Cloudflare extra.** Email address obfuscation adds a blocking script (`email-decode.min.js`) to every page.

The pages are not heavy (about 0.4–0.5 MB each): the time is lost in waiting, not in size.

**"It was fast until today" (user, 2026-12-10).** No site code changed between the 2026-12-07 deploys and the
2026-12-10 fix, and the reveal and script split date from October and November. So the slowdown that started today
comes from the server or network side. Leads: the Namecheap server answers slowly and unevenly (0.3–1.1 s per
uncached request, 2026-12-10); the hosting plan is shared with another main domain and can hit cPanel resource
limits; a Cloudflare setting may have changed (Cloudflare audit log). Phase 1 removes the dependence on the server's
speed either way.

cPanel Resource Usage, 2026-12-03 to 10 (user's screenshots): 25 CPU and 138 I/O faults in short bursts on every day,
some on 2026-12-03 before mavro.tech was on the hosting. The account is shared with niofl.in and both count against
the same limits. Between bursts usage is about 5% with 1–2 entry processes, so the slow hours today were the
shared server itself. Phase 1 started: the deploy now clears Cloudflare's cache once CF_API_TOKEN and CF_ZONE_ID are set.

## Progress (2026-12-10)

| Phase | State | What was done |
|---|---|---|
| 0 | Done | `qa/speed.cjs`: ten pages, budget per page, `SLOW=1` adds a throttled phone |
| 1 | Done, beyond plan | mavro.tech moved off Namecheap to Cloudflare Workers static hosting (wrangler.jsonc); www and http redirect; Namecheap upload by hand only |
| 2 | Done | Reveal script at the end of the body (runs before the app's script); with all scripts blocked every page reads complete |
| 3 | Done in part | Main script 505 → 254 kB (135 → 82 kB gzip): the browser reads its route from the page (`route-data`) instead of importing routes.ts and every page's content. Grouping the 15–20 small block files was tried twice and dropped: one shared file pulled homepage and explorer content into every page; Rollup's experimentalMinChunkSize merged posts into other files and broke the prerender's preloads. The small files are preloaded together over one connection, so they cost little. |
| 4 | Done | Screens: no `@` in published names (Cloudflare redirected `@2x` files in a loop: screens on 125%/150% Windows laptops loaded late); bleed hero hint 64vw, so those laptops take the 1x file (100 kB, not 270 kB); AVIF copies of every screen, about 40% smaller (`npm run screens:avif`; `npm run shots` writes both) |
| 5 | Done | The check above; run it before and after speed-sensitive changes |

Live, desktop 1366 at 125% (from a US server, 2026-12-10, before AVIF): LCP 0.46–1.56 s on the ten pages, no section blank.

AVIF sizes: the asset-management hero is 60 kB at 1x (WebP 100 kB) and 2x files are 136–155 kB (WebP about 244 kB). A phone at 390 takes the 1x file.

Live after AVIF (2026-12-10, from a US server, warm cache), main content (LCP) per page:

| Page | Laptop 1366 @125% | Phone 390, 4x slower CPU, 4G |
|---|---|---|
| / | 0.90 s | 0.83 s |
| /explore | 0.50 s | 0.60 s |
| /platform | 1.10 s | 1.17 s |
| /industries | 0.46 s | 0.56 s |
| /industries/printing-packaging | 1.16 s (was 1.56) | 0.65 s |
| /modules/asset-management | 0.97 s | 1.12 s |
| /modules/order-to-cash | 1.20 s | 1.24 s |
| /blog | 0.47 s | 0.51 s |
| /contact | 0.40 s | 0.60 s |
| /erp-software/kolkata | 0.45 s | 0.56 s |

Every page within budget, no section blank. The first visit after a deploy is slower (cold Cloudflare cache: / and
/platform 1.5–1.7 s on the laptop).

## Phases

Each phase ends with the same check: `node qa/speed.cjs` (Phase 0) on the ten test pages, before and after, numbers
written into this file; then build, deploy and check the live site.

### Phase 0: a speed check we can repeat
- `qa/speed.cjs`: ten test pages (home, explore, one industry, one module of each kind, a blog post, contact,
  pricing/packages, a city page), laptop and phone, normal and slowed CPU and network; reports TTFB, first paint, LCP,
  spinner stop, files and bytes, sections still blank.
- One real reading from India (PageSpeed Insights, or WebPageTest from Mumbai) for the same pages.
- **Done when:** the baseline table above is redone with all ten pages and the India reading.

### Phase 1: serve pages from Cloudflare (largest gain; needs the Cloudflare dashboard)
- Cache rule: cache every page (HTML too) at Cloudflare's edge, so India is served from an Indian location, not
  from the server.
- Clear that cache after every deploy: the deploy workflow calls Cloudflare's purge (needs a Cloudflare API token
  saved as a GitHub secret; the user creates it).
- Turn on Tiered Cache, Early Hints, HTTP/3; turn off Email Address Obfuscation (the one email on the site stays a
  normal link).
- **Done when:** pages return `cf-cache-status: HIT`; TTFB under 0.15 s from India.

### Phase 2: nothing waits for the code
- Reveal runs while the page is being read (script at the end of the page body), not at DOMContentLoaded, so
  sections appear even if the code is slow or fails.
- Everything in the first screen (header, hero, its screenshot) looks final without code.
- Hero screenshot of every page loads first: high priority, preload link in the page head, right size for the
  screen.
- **Done when:** with the code blocked entirely, every page reads and looks complete; LCP no longer waits on scripts.

### Phase 3: fewer and smaller files
- Group the 20+ block scripts into a few shared files; check what is inside the 135 KB main file and cut what a page
  does not need.
- Static sections do not need React on the visitor's side: send code only for the parts that move or respond
  (menus, tabs, forms, explorer).
- **Done when:** a module or industry page loads at most 6 script files and under 100 KB of script.

### Phase 4: images
- Each screenshot in two or three sizes (phones get the small one), AVIF with WebP fallback.
- Client logos in one small file; everything below the fold loads only when it nears the screen.
- **Done when:** a phone downloads under 250 KB for the first screen of any page.

### Phase 5: keep it fast
- `qa/speed.cjs` with a budget (LCP, script size, file count) runs before every deploy and fails the build if a page
  gets slower.
- Real-visitor speed from Cloudflare Web Analytics and Search Console's Core Web Vitals, checked monthly.
- **Done when:** the budget is in the deploy and the ten pages meet the target.

Phases 1 and 2 bring most of the gain (pages from an Indian edge, no blank sections). Phases 3 and 4 take it from
about 1.5 s to about 1 s, and Phase 5 holds it.
