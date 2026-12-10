# Decisions and user preferences

What the user asked for, liked and rejected, with the reasoning. Read before changing design; do not
reintroduce anything under "Rejected". Add new entries as soon as the user states a preference.

## Standing preferences (apply everywhere)

| Preference | Detail |
|---|---|
| Official logo only | The supplied MAVRO.AI image (`brand/mavro-logo.jpg`), never redrawn or recoloured; light backgrounds only. |
| Colours from the logo | Violet `#7a36fb`, blue `#0a48fd` (primary), cyan `#03c8fd` (accent), navy `#090e34` (ink). Light site; ERP Connect and the Demo panel are the dark navy moments. Tier colours: Base = blue, Portals = cyan, Premium = violet. |
| Font | Manrope only. |
| Homepage backgrounds follow chapters | User's pick of three plans, 2026-12-07 ("first 1 looks fine"): sections that belong together share one background, which changes only when the topic does: Hero white · Showcase paper · Connect night · Explore + Workflow white · Industries + Implementation paper · Stories night · FAQ + Demo white · navy footer. The second section of a chapter starts half a gap below (`section--cont`). Rejected plans: Light to dark (page darkens into a navy close), One canvas (all paper, one navy band). |
| The user picks from the three | When a section is designed three ways, show the user all three (laptop and phone screenshots) and let them choose before it goes live; the scores are advice, not the decision (user, 2026-12-07: "show the 3 you generated, i will choose the right one"; they picked Theatre for the Showcase over the top-scored Deck). Keep the three candidates until the user has chosen. |
| No eyebrow labels | No small uppercase labels above headings, anywhere (removed 2026-10-22). |
| Every module is live | No "Coming soon" tags anywhere. |
| No "Premium" tag on individual modules | Package names may appear as section titles, but modules are not marked. |
| Every module gets its own space | No compact lists of module names; each module gets a card or a panel. On the homepage this is being replaced by one condensed "Explore the platform" section (improvement plan item 4, approved 2026-10-22); the full catalogue moves to the mega-menu and future module pages. |
| Keep the product screenshots | The prototype screenshots (`src/assets/screens/`, from `prototype/`) are approved; restyling the site must not replace them. |
| Fit the screen | Sections should take about one screen on laptops and large monitors alike (rem scaling, see README "Responsive sizing"). |
| Fully responsive | Every screen size and device type: phones, tablets, laptops, 27" monitors. |
| No invented claims | Stats, testimonials, certifications, customer results only when supplied and verified. Client logos are supplied (clientele slide). **Exception until launch (user, 2026-11-09):** industry pages beyond the deck may carry invented framing, marked `draft` in `src/data/industries.ts` (draft pages are `noindex` and out of the sitemap; Phase 28 needs zero drafts). Even in drafts: no statistics, customer names or results, testimonials, certifications, or claims of meeting a named regulation. |
| Git: `main` only | All work is committed and pushed to `main`; no feature or session branches (user, 2026-10-23). Repeated firmly on 2026-10-24 after Phase 14 was pushed to a session branch: "I don't want to see that you are working on other branch". Applies even when a cloud session is told to use a `claude/...` branch; if a push to `main` is blocked, ask the user instead of using another branch. |
| Content from the decks | Module names, portals, packages and ERP Connect come from the user's decks (docs/PRODUCT.md). |
| Missing deck content | Where a deck says nothing about a module (or part of one), use standard information for that kind of module, kept to the modules MAVRO offers (user, 2026-10-23: "just know the modules we are offering, and if something is missing for any module, use standard info"). Still no invented figures, customer results or certifications. Accounting is the first case. |

## Section by section

| Section | Decision | Why / history |
|---|---|---|
| Section order | **Since 2026-12-07 (DES-19 phase 1):** Hero, Product showcase, ERP Connect (night), Explore the platform, Workflow, Industries, Implementation, Customer stories (night), FAQ, Demo. Platform intro and Why MAVRO are cut | User: ERP Connect is a focus section and the product's look and feel matters, so both moved up (2026-10-19). User, 2026-12-07: the page is too bulky and repeats itself; cut sections that say the same thing, eyebrow texts and redundant subtexts. Platform intro restated Explore's three packages; Why MAVRO's six points each restated another section (GST → FAQ, channel → portals, visibility → showcase, shared engine → platform, mobile → Connect, partner → implementation). |
| Header nav | **Since Phase 3 (2026-10-23):** Platform ▾, Solutions ▾, Customers, Resources ▾, Company ▾, Request a demo (SITE-PLAN.md section 8). The "Explore the platform" text link left the header (the plan has only the demo button) | Five destinations instead of six homepage anchors; every link opens a real page once it exists. No dead links. |
| Mega-menu | **Since Phase 3:** branched. A rail (Base modules, Portals, Premium modules, ERP Connect; it opens on Base) and a stage: a package shows its modules by area with icon and summary; Portals shows the four portal cards and the supply-to-retail chain; ERP Connect shows the systems, the five benefits and the no-direct-access rule. Featured card bottom right: "Already on SAP, Oracle or Tally?" with a miniature of the Connect board (on the Connect branch: the TMS-alongside-SAP story). Modules carry no package tags; the package is only the branch | SITE-PLAN.md section 8; user removed premium tags earlier. |
| Hero band | Client logos ("Trusted by"), grey, colour on hover | User: "in this row, our clientele should come, not the modules" (2026-10-22). |
| Hero visual | **Since 2026-12-06 (user: "it should represent a complete factory, the current one is very small...and i dont like it"; picked B):** a whole factory site in the same isometric medium (`art/src/canvas-core/heroFactory.ts`, brief in art/brief.md): gate and weighbridge, yard and silos, production hall, warehouse and docks, QC lab, office, road; cyan data lines from every building to the office. Large on the right, running off the window's edge; its height follows short screens so the client band stays on the first screen. Scores: B side bleed 46 (clarity 5, fits 5, phones 4, motion 4, a11y 5, every case 4), A panorama under a centred headline 40, C full bleed behind the words 33 (text over art). **Before that, since 2026-10-31 (user):** an anidoodle loop in the Isometric cutaway style: a miniature plant where one blue order tote rides a conveyor through order desk, press, warehouse racks, dispatch truck and ledger desk, every station wired to one data core (`art/brief.md`). User's choices: "Looping machine", "Isometric cutaway", "Miniature plant on a loop"; approved on the rendered loop. Replaced: custom three.js scene: platform core + six module nodes + two floating UI panels (sales order, work order) on a diagonal | Original brief; reduced from three panels in item 8 so the core reads clearly. |
| Hero copy | **Since D1 (2026-11-09, user's pick):** "The Super ERP / for Indian businesses." with a lead naming core ERP, HR and payroll, portals and specialised modules for every industry. Replaced: "One ERP for manufacturers & distributors." + proof points: live in 25–30 days, GST and India payroll built in, works with SAP/Oracle/Tally | Design review item 1 (2026-10-22): name the audience, answer speed / India / existing-ERP questions up front. |
| Implementation | Timeline + phase cards + support strip from deck slides 25 and 28; generalised (the deck's "attendance and payroll first" became "priority modules first") | Design review item 1. |
| Module packages | **One section, Explore the platform** (item 4, 2026-10-22): package tabs, then featured modules in a rail beside a panel with the module's story and an illustrative screen. Supersedes the carousel, the Portals section and the Premium list/panel below (kept for history) | User approved condensing the three sections after the design review. |
| (history) Base modules | Pinned horizontal carousel driven by vertical scroll with mini module screens | Superseded by Explore; the mini screens were then replaced by full product screens at the user's request. Snapshot in `legacy/module-sections-2026-10-22/`. |
| (history) Premium modules | Grouped list on the left, panel on the right that changes on click | Superseded by Explore, which keeps the same list-left / panel-right idea the user liked ("one side ... other side changing when clicked"). |
| (history) Portals | Chain diagram + one card per portal | Superseded by Explore; the chain is now the Portals tab's visual, with the selected portal lit. |
| ERP Connect | Architecture from the connectivity deck's integration page only (systems → MAVRO Database → MAVRO App → users; "no direct ERP access") | User: "just take the connectivity page". |
| Product showcase | Heading and team tabs left, large screenshot right | Fits one screen on laptops. |

## Design review, 2026-10-22

The user asked for an expert review and approved every recommendation, to be built one at a time from most to
least important, with full design effort. The ordered list lives in [STATUS.md](STATUS.md) ("Improvement plan").

## Demo form and mid-page CTAs (improvement item 2, 2026-10-22)

| Decision | Choice | Why |
|---|---|---|
| Closing section | One navy panel: pitch, what the demo covers, direct email and phone on the left; a white form card on the right. Replaces the old FinalCta | A real form converts better than a single mailto button; the navy matches the wordmark. |
| Fields | Required: name, work email, phone, company. Optional: current system (select), interests (Base modules, Portals, Premium modules, ERP Connect), message | Enough to prepare a tailored demo without a long form. |
| Delivery | JSON POST to `site.demoEndpoint`; while it is `null`, open a pre-filled email to `site.contactEmail` | Static site, no backend yet; the fallback still delivers every request. |
| Validation and accessibility | Validate on submit, then live; an alert plus per-field errors tied with `aria-describedby`; focus moves to the first invalid field; the result card is a `role="status"` and takes focus | Keyboard and screen-reader users get the same feedback. |
| Spam | Hidden honeypot field; if filled, show success and send nothing | No CAPTCHA friction for people. |
| Interests | 2 x 2 tiles (one column under 380px) | Four pills wrapped with one left alone on a row. |
| Mid-page CTAs | After ERP Connect ("Running SAP, Oracle or Tally?", ticks ERP Connect) and at the end of Premium ("Not sure which modules you need?", dark tone). Both scroll to `#demo` | Catch intent where it forms instead of only at the page end. |
| Contact details | contact@saisatwik.com, +91 92114 29011 (from the deck) | Real channels for people who prefer not to use a form. |

## Security, compliance and contact (improvement item 3, 2026-10-22)

| Decision | Choice | Why |
|---|---|---|
| Why MAVRO evidence | The sample document trail (a duplicate of the Workflow section) is replaced by a "Trust, built in" card under the heading: tabs India compliance / Security | Buyers ask about GST, payroll statutory and data security early; the deck has concrete facts for both. |
| Compliance tab | Five rules (GST and e-invoicing, input tax credit, goods movement, statutory payroll, contract labour), each with the returns or registers it covers as tags and one line of what MAVRO does | Scannable; tags carry the terms buyers search for. |
| Security tab | Four figures (AES-256, 7 years audit retention, RPO < 4 hr, RTO < 8 hr) then six controls | Only the deck's own figures; no certifications are claimed (none are in the deck). |
| Layout | Both panels share one grid cell so the card never changes height; on wide screens the principles list stretches its three rows to the aside's height | No jump on tab change; no empty gap under the principles. |
| Footer | Head office (pin icon), phone and email under the brand note; the same details in the Organization structured data | Real contact details from the deck. The deck gives the PIN as 201009 on both slides that show it. |

## Explore the platform (improvement item 4, 2026-10-22)

| Decision | Choice | Why |
|---|---|---|
| Structure | Package tabs (name, blurb, live module count) above a stage: featured-module rail on the left, panel on the right (kicker, headline, body, points, visual) | The list-left / panel-right pattern the user preferred for Premium, applied to all three packages. |
| Featured modules | Base: Order to Cash, Accounting, HRMS and Payroll, Procure to Pay, Production, Inventory. Portals: all four. Premium: Transportation, Scheme and Rebate, Warehouse, Shop Floor Control, Auction and Bidding, Contract Labour Supply. Set in `explore.packages.*.featured` | The modules that carry the deck's story (O2C, India payroll, the channel, logistics). Easy to change. |
| The rest of the catalogue | "All N base/premium modules" opens the Platform mega-menu (drawer on phones); no compact name list | Name lists were rejected earlier; the menu already holds every module, and module pages come in Stage B. |
| Visuals | Base: a **full product screen per module** (prototype pages o2c, accounting, payroll, purchase-order, work-order, stock-item), in the wider column and bleeding off the panel's edges. User asked for these instead of the mini snippets (2026-10-22): "create a screen of a page of that module", same design as the Showcase screens. Portals: the supply-to-retail chain with the selected portal and its link lit. Premium: the existing drawings | Reuses approved work; each package has its own visual language. |
| Stability | Panel has one minimum height on desktop, so switching packages or modules never moves the page below | Avoids layout jumps. |
| Old anchors | `#modules`, `#portals`, `#premium` are markers at the section top; following them selects the tab | Nav, footer, mega-menu and the platform diagram keep working without edits. |
| Background | White, right after ERP Connect; item 5 makes ERP Connect dark so the two separate | Avoids two dark bands next to each other once Connect is dark. |

## ERP Connect and the platform diagram (improvement item 5, 2026-10-22)

| Decision | Choice | Why |
|---|---|---|
| ERP Connect | A dark band: navy with brand light pooling behind a glassy board; the MAVRO Database hub is the one bright, glowing object; wires and packets in cyan and violet; the heading's second line in the gradient | ERP Connect is a focus section (user, 2026-10-19); the dark band sets it apart and matches the wordmark. |
| Benefits | The connectivity deck's five benefits (slide 5) as a row under the board: fewer ERP licences, simple role-based screens, beyond native ERP limits, your own workflows, mobile for every user | Says why the architecture matters, from the deck; no figures added. |
| Rhythm | Showcase (paper) → ERP Connect (navy) → Explore (white) → Workflow (paper) | No two neighbours share a background. |
| Platform diagram | Tier labels are links to Explore's packages with a small arrow; hover or focus lifts the matching plate and outlines it in the tier colour; clicking a plate follows the same link. The shared-platform layer is not a link | Makes the overview a way in to the detail; the SVG stays decorative, the labels carry the links for keyboards and screen readers. |

## Industries (improvement item 6, 2026-10-22)

| Decision | Choice | Why |
|---|---|---|
| Which industries | Manufacturing (OEM suppliers, multi-line plants), Distribution (dealer, distributor and retail networks), Pharma (multi-plant, GMP), **Service providers** (IT companies and professional services). Exporters replaced by Service providers at the user's request (2026-10-23: "we have service providers like IT companies instead of exporters"). Printing and packaging dropped. **Superseded by D1 (2026-11-09): twelve industries, printing and packaging featured (see "D1 content" below)** | The deck's own audiences (slide 2) plus pharma from its module pages. "FMCG" is not used because the deck does not say it. |
| Claims | Only capabilities from the deck. Left out: "trusted by major automotive OEMs", "markets on every continent", "60+ countries" | Unverifiable customer and reach claims. |
| Layout | Four industry cards above one full-width panel: headline + three points, the order flow on one line, then module chips | A side list squeezed the 10-stage flow onto two lines. |
| Module chips | Each opens that exact module in Explore the platform (package tab + module tab); only featured modules are used. **Since Phase 27 (2026-10-31):** each opens the module's own page; Explore is the fallback only for a module without one | "Each links to its relevant modules" from the plan, without dead ends; the plan's Phase 27 points the homepage at the new pages. |

## Visual refinements (improvement item 8, 2026-10-23)

| Decision | Choice | Why |
|---|---|---|
| Headline treatments | Three second-line styles in `base.css`: `.soft` (grey), `.grad-text` (brand sweep), `.mark` (ink with a brand-gradient marker that draws in on reveal), plus a centred one-colour heading (`head--center`). Neighbouring sections never share one. Current order: Hero grad, Intro soft, Showcase mark, Connect grad (dark), Explore soft, Workflow centred, Implementation grad, Industries mark, Why soft, Stories mark (dark), FAQ grad | Every section used dark + grey, which read as a template. Keep the rule when adding sections. |
| Hero panels | Two (sales order, work order) instead of three; **removed with the three.js scene (2026-10-31)** | Less clutter around the 3D core. |
| Workflow | No travelling light pulse on the line | Decoration that competed with the steps. |

## FAQ (improvement item 9, 2026-10-23)

| Decision | Choice | Why |
|---|---|---|
| Written for search | User: "write faqs according to aeo geo seo". Questions phrased as buyers search; each answer opens with a direct, self-contained statement naming MAVRO, then specifics (module names, GST returns, ERP versions, 25 to 30 days), 30 to 70 words | Answer engines and AI overviews quote short, complete answers that name the entity. |
| Facts | Only from the decks; module counts computed from the catalogue. No pricing, hosting or data-ownership answers until the user supplies them | No invented claims. |
| Markup | Native `<details>` (answers always in the HTML, keyboard accessible, no JS); `h3` questions; anchor id per question; FAQPage JSON-LD built from the same items | Crawlers see every answer; schema and page can never disagree. |
| Placement | After Why MAVRO, before the demo; paper background; gradient headline (the headline-variation rule) | Objections answered right before the ask. |

## Customer stories (improvement item 10, 2026-10-23)

| Decision | Choice | Why |
|---|---|---|
| Source | Deck slide 23's three implementations ("Clients anonymised, results verified"); user approved using them "in a way it suits on the site, not as it is" | Real, verified results are the strongest proof on the page. |
| Rewrite | Each becomes a short case: client type and sector, one headline result, the starting point (only what the deck's bullets imply), what was built, three deliverables, links to related modules. Clients stay anonymised | Reads as a story instead of a slide; no added facts. |
| Design | Dark band (`section--night`), three glass cards; the result leads, a muted before figure with an arrow into the after figure in the brand sweep; the figures line up across cards | Results are the point; the dark band sits between white Why MAVRO and paper FAQ. |
| Headline | "What clients changed with MAVRO." with the marker treatment (brighter on navy) | Follows the headline-variation rule (Why soft, Stories mark, FAQ grad). |

## Navigation (Phase 3, 2026-10-23)

| Decision | Choice | Why |
|---|---|---|
| Links follow the route table | Each link in `src/data/nav.ts` names its page and a homepage fallback; it goes to the page once the route exists, the fallback until then, and is hidden if it has neither (About, Careers, Blog, Privacy, Terms today) | The menus grow by themselves as pages land, and never show a dead end. Replaces the old `href: null` rule |
| Fallbacks | Packages and modules → Explore (the module opens via `data-module`); industries → `#industry-<slug>` (picks that industry); Customers → `#stories`; Implementation → `#implementation`; Security and compliance → `#why`; Contact → email | Every menu entry is useful today |
| Panel height | The Platform stage has one height for every branch (the overview's), so moving along the rail never moves the panel's edge | No jumping panel under the pointer |
| Hover intent | Menus open after 90 ms of hover (60 ms when switching from an open menu) and close 220 ms after leaving; rail branches switch after the pointer rests 110 ms and only on real movement, so a panel opening under a still cursor keeps its branch | Diagonal moves towards a module do not switch the panel |
| Keyboard | Triggers are buttons with `aria-expanded`; Up/Down/Home/End move along the rail and focusing a branch shows it; Escape closes and returns focus to the trigger; the drawer traps focus and Escape returns to the menu button | Disclosure pattern, not an ARIA menu: everything reads and tabs as links |
| Solutions | By industry (4; **since D1: the five featured industries + "All industries"**), by need (ERP Connect, replace a legacy ERP or Tally, India compliance), the first customer story as a navy card led by its result. Narrow desktops (<1200px) drop the story card | SITE-PLAN.md section 8 |
| Company | The company pages that exist, then phone, email and city | Gives the menu something useful before About and Careers exist |
| Mobile | Full-screen drawer: module search on top, then accordions Platform → package → business area → module, Solutions, Customers, Resources, Company; demo button pinned at the bottom | SITE-PLAN.md section 8 |
| Footer | Brand, contact block, then five columns: Platform, Popular modules (8), Solutions (4 industries; **since D1: five featured + All industries**), Resources, Company; legal links appear when their pages exist. Footer note now says "service providers" instead of "exporters" | SITE-PLAN.md section 8 and the industries decision |

## Module model and screens (Phase 4, 2026-10-23)

| Decision | Choice | Why |
|---|---|---|
| Site title | **Since D1 (2026-11-09):** "MAVRO \| The Super ERP for Indian businesses in every industry". Before: "MAVRO \| Enterprise ERP for manufacturers, distributors and service providers" | User, 2026-10-23 ("yes change the title"), following the industries decision |
| Module URLs | Explicit slugs per catalogue entry (`slugs.ts`); `/modules/distributor-portal` rather than a slug made from "Distributor / B2B Portal" | Stable, readable URLs that do not change if a display name changes |
| Phone screens | Captured without a device frame; the site draws the frame (navy bezel) around them | One capture works in any frame size; the frame stays in the design system |
| Prototype sidebar | Module screens list every module by business area, the active area open and the active module's views under it; homepage screens keep their original sidebar | "The sidebar grows to cover every module" (SITE-PLAN.md 6) without re-capturing approved screens |

## Module page template (Phase 5, 2026-10-23; pending the user's review)

| Decision | Choice | Why |
|---|---|---|
| FAQ wording | "Exporters" removed from the homepage FAQ ("What is MAVRO?" now says service providers; "Who is MAVRO for?" and the multi-currency answer no longer name exporters) | User, 2026-10-23: "yes change the faq too" |
| Order to Cash screens | All four deck views (order book, order workflow, collections and dunning, sales order register) under `prototype/modules/order-to-cash/` with the module sidebar. Order book and order workflow are the approved `o2c` and `sales-order` screens moved onto the module shell (same content; the homepage keeps its originals); the register is new | One consistent sidebar across the module's tour; reuse where the screen is genuinely the module's view |
| Phone screen | The module's phone screen (O2C: credit release) stands in front of the lead screen in the hero | Shows web and mobile together without another section |
| Hero | The plate and screen hang from the hero's bottom edge, which cuts the screen on every desktop size | No empty band under the screen |
| Section headings | Shared across modules with the module's name (`template.ts`); per-module copy is the content file | 42 pages stay consistent; content effort goes into the module's own facts |
| Demo from a module page | The demo button ticks the module's package and starts the form's message with "I would like to see <module>." | The form keeps its four interests; the module still reaches the team |
| Deck adaptation | The deck writes O2C for distribution-led pharma; the page states the same capabilities for every industry (FEFO stays, as batch allocation) | The site serves four industries |

## Module page template, review round 1 (2026-10-23)

| Decision | Choice | Why |
|---|---|---|
| Hero screen | Runs off the window's right edge on every desktop size (width max(52rem, 50vw + 14rem)), cut by the hero's bottom edge; no tinted plate and no border lines around it | User: "the screen should be in extreme right … like we have on our homepage, and these lines should not be visible" |
| Phone mockup | A drawn device: graphite rim with a light edge, black bezel, Dynamic Island, side buttons, glass sheen; all sizes proportional (`Screen device="phone"`) | User: the earlier phone boundary "doesn't look good" |
| Who uses it | Industry cards with a coloured band (icon, name), who the industry is, what the module does there and a link; the people who work in it with an initials avatar, their task and a "Works in <view>" chip linking to the screens | User asked to improve the section |
| Built on the platform | The page's one night band: the module drawn on top of the eight platform features with a rail into each | User asked to improve the section |
| Related modules | Each card shows that module's real lead screen (its deck screen 01, built now: CRM pipeline, SFA field force, Customer Service ticket load, Scheme and Rebate schemes), cropped to its content | User: "put 1 screen of that module" |
| Screens are a sample | Every module has its full set of views (`src/data/modules/views.ts`): the prototype sidebar lists them all, and the page names the views the tour does not show ("Also in Order to Cash") | User: "if we are putting 4 screens per module, that doesn't mean we will have only 4 screens in the entire module" |

## Module page template, review round 2 (2026-10-23)

| Decision | Choice | Why |
|---|---|---|
| Clients on module pages | The homepage client band ("Trusted by", the clientele logos) sits at the foot of every module hero (`blocks/ClientBand.tsx`, shared with the homepage, same markup) | User: "put the clientele on these pages as well, just like homepage" |
| No decorative colour | One brand colour per element: industry cards are white with a blue icon tile (no coloured gradient bands), role avatars are neutral, the platform plate is navy instead of the brand sweep, the module card on the platform is plain, the flow's current node is solid blue, capability accent lines are solid, the CTA band keeps one soft light | User: the coloured glowing bands "look like AI slop" |
| Page rhythm | Hero (light) + client band, then white / paper alternating to the FAQ, one night band (the CTA), navy footer (since 2026-12-06; was white); headline treatments cycle soft, mark, grad without repeats | Design pass after the user asked for backgrounds "in good sync and not random" |

## Rest of the site (Stage B planning, 2026-10-23)

| Question | User's decision |
|---|---|
| Other products in the detailed decks (CRM for real estate, ATS, LOS + LMS) and the off-roll workforce service | "None for now": not on this site |
| Pricing | No pricing page; demo and quote only |
| Product screens on the new pages | "We will generate the screens by ourselves, just like we did on the homepage … we will not use the screens in the appendix, 3-4 screens per module, and all will be according to the module for which they are built, not common." Every module gets 3–4 bespoke HTML prototype screens; no generic templates |
| Blog and careers | Plan them, hidden until content exists |
| Working style | Plan first (SITE-PLAN.md), then a phased plan, then implement phase by phase; no section built lazily |
| FAQ page | "No separate FAQ page": FAQs on the homepage and in each page's own FAQ block |
| Industries | Service providers (IT companies) instead of Exporters, site-wide |
| Plan approval | SITE-PLAN.md draft 3 approved (2026-10-23); IMPLEMENTATION-PLAN.md derived from it, one phase per session, module template reviewed by the user after Phase 5 before the module phases |

## FSC Portal (Phase 16, 2026-10-26)

| Decision | Choice | Why |
|---|---|---|
| What FSC Portal is | **Forest certification (FSC + EUDR)**: GPS plot registry, offline harvest logging, chain of custody from parcel to container, EUDR due-diligence statements. The slide 84 appendix (forwarding and stocking centre: consignment stock, cycle counts, damage claims) is not used | The deck contradicts itself (slide 10 and the slide 23 story against slide 84); the user chose forest certification. The FSC customer story links to the page; the homepage Explore panel and menu summary changed to match |

## Rejected (do not bring back)

- Coloured gradient bands, multi-colour avatars and glowing accents on cards ("looks like AI slop", 2026-10-23).
- A "Platform overview" branch in the Platform mega menu listing every module (user, 2026-10-23: the Base, Portals and
  Premium branches already cover it, and it looked cluttered). Platform overview stays a footer link. Since 2026-10-30 (the page was not reachable from the header) the mega menu also has one plain "Platform overview" link under its rail, and the mobile drawer one at the top of its Platform accordion; that is a link to a page, not a branch listing modules.
- Eyebrow labels above headings.
- "Coming soon" tags; "Premium" tags on modules.
- Compact lists of module names (the "also in the package" lists).
- A "Jump to" bar of business-area anchors over the module cards on package pages (removed 2026-10-30 at the user's request).
- Isometric 3D figurines in the Base module cards (replaced by mini module screens).
- Small "snippet" mini screens for Base modules (replaced by full product screens, 2026-10-22).
- Premium modules as a cloud of chips beside the heading.
- Modules scrolling in the hero band (replaced by client logos).

## Left out on purpose (user may revisit)

From the product deck, not used because they are unverifiable marketing claims: ROI figures,
"400+ AI capabilities" and the AI slides, "exports to 60+ countries", competitor comparison table. The
implementation time ("25 to 30 day phased implementation") is used, as stated in the deck. The slide 23 success
stories are used since 2026-10-23, with the user's approval (see Customer stories).

## Working order after the pages (user, 2026-11-09)

| Decision | Choice | Why |
|---|---|---|
| Next workstreams | **Content optimisation in one session, then SEO, AEO and GEO in another, one after the other, not together**; launch QA (Phase 28) after both | User: "suppose in another session i want to optimise the content of the site, and in another session i will do the seo aeo and geo, all one after the another, not together". Plan: IMPLEMENTATION-PLAN.md, Stage D |
| Continuity | Everything needed to continue lives in the repository's docs, so a new session or a new account loses no context | User: "if i start a new session, or even on a new account, nothing will be lost context wise" |
| Demo buttons | **"Request a demo" on inner pages opens the form on `/contact`** (interest and module still pre-filled); the homepage and Contact keep their own form in place. Done 2026-11-09 | User: "Request a demo on inner pages open /contact - yes" |
| Audience | **MAVRO serves all types of industries**, not only manufacturing and distribution (IT, printing, pharma named). Supersedes the 2026-10-22 industries scope for positioning (that table stays the record of the four industry pages); D1 repositions the copy | User: "we are not only into manufacturing or distribution industry but a lot of industries, like it, printing business, pharma and all, we serve all type of industries" |
| Markets | **India first; then Indian cities, each with its own page for local queries; then the UAE and the GCC countries** | User: "our main target is india, then our target will be indian cities, for which we will make seperate pages ... after that, uae and gcc countries" |
| Search goal | Rank for SEO, AEO and GEO queries and appear in Google's AI answers (no one can guarantee that; D2 does what helps) | User: "site should list for all aeo seo and geo queries, should also get in the google search ai box" |
| High-volume modules | General modules with the most searches (payroll, HRMS and the like) get their own push so the site holds its indexing on them (D5, last) | User: "the modules which are general but they have the highest queries like payroll, hrms, and such, should also be dealt in a manner that we dont loose our grip in indexing in such modules" |
| Order | D1 content → D2 SEO/AEO/GEO → (Phase 28 launch QA, recommended here) → D3 city pages → D4 UAE/GCC → D5 module queries; one session each | User's sequence; QA placement is a recommendation the user may move |

## D1 content (user, 2026-11-09)

| Decision | Choice | Why |
|---|---|---|
| Headline | "The Super ERP / for Indian businesses." | User picked it from three options |
| Industries named | Every major industry that uses an ERP or MAVRO's modules; the user named Manufacturing & distribution, Pharma & healthcare, IT & professional services, Printing & packaging. The site keeps the four existing industry pages and adds draft pages (list in STATUS.md) | User: "all other major industries which use erp or the erp modules we have made" |
| Industry pages | **Every industry the site names gets its own page** | User: "there should be pages for the industries we mention" |
| Names | **"Pharma and healthcare"** (was Pharma) and **"IT and professional services"** (was Service providers; URL now `/industries/it-services`, homepage tab "IT services" so it fits). The `lower` field keeps "IT" capitalised mid-sentence | User: "rename them" (2026-11-09), following the names they gave for D1 |
| Featured | Five on the homepage tabs, Solutions menu, drawer and footer: manufacturing, distribution, pharma, service providers, printing and packaging (the user's named groups); the rest on `/industries` | My call, offered for veto |
| Left out | Staffing and manpower (Contract Labour Supply and Purchase are the principal employer's side, so a manpower-supplier page would be mis-grounded), FMCG (inside distribution and food), automotive (inside manufacturing), education and shipping (no modules for them) | My call, offered for veto |
| Draft claims | Where the decks say nothing, write the framing now and mark it as draft; real facts replace it before launch | User: "apart from that, invent the claims, we will remove and add real things once we are ready to launch the site" |

## D2 SEO, AEO and GEO (user, 2026-11-09)

| Decision | Choice | Why |
|---|---|---|
| Production domain | **Not decided yet**; `site.url` stays the `https://mavro.example` placeholder (one line to change) | User picked "Not decided yet" |
| AI crawlers | **Allow all** (GPTBot, ClaudeBot, PerplexityBot, Google-Extended and the rest), plus an `llms.txt` | User: "Allow all" |
| Share image | **Made from the hero art**: one 1200×630 default for every page | User: "Make one from the hero art" |
| Profiles and About text | Sent by the user at launch; until then no `sameAs`, and the Company page stays empty | User: "i will send links later during launch, i will send the about text later" |
| Pricing, deployment, data | Pricing has no fixed model ("depends on the need"); **cloud and on-premise both offered**; **the client owns its data**. Stated word for word from `site.facts` (site.ts) in the homepage, platform and security FAQs | User: "pricing model is not fixed, it depends on the need, cloud and on prem both options are there, data is owned by the client" |

## Phase 28 launch QA (2026-11-09)

| Decision | Choice | Why |
|---|---|---|
| Contrast | `--cyan-600` #0291c0 → #02729e, `--ok` #0a9b6c → #077a55, `--warn` #b26b00 → #955800; the platform diagram's fourth step number uses an 80% blue mix. The portal tier reads a deeper teal, still distinct from the brand blue | WCAG AA 4.5:1 for text (axe found 3.2–3.8:1) |
| Page hero | No scroll fade-in on the page hero's text and screen (the industry variant's tilt keeps it); eager hero screens load at high priority | The fade hid the largest paint until the JavaScript ran: LCP on a throttled phone fell from 3.9 to 0.9 s (hub), 2.8 to 1.0 s (contact), 5.0 to 3.1 s (module page) |
| Accessibility fixes | The trust panel's tab panel wraps its list; inline CTAs are `div`s, not nested `aside`s; the timeline that scrolls on phones takes keyboard focus | axe: list items need a list parent, complementary landmarks must be top level, scrollable regions need keyboard access |
| Share image | One default (public/og.png) for every page, not one per template | The user chose one image from the hero art (D2) |
| Structured data validation | `qa/seocheck.cjs` (parsing, `@id` references, FAQ text visible), not Google's Rich Results Test | No external validator reachable from the cloud session; run the Rich Results Test once the domain is live |
| `/pipeline-check` | Removed | Planned for Phase 28 |

## D3 city pages (user, 2026-11-09)

| Decision | Choice | Why |
|---|---|---|
| Cities | **All three groups** plus the cities where SaiSatwik has people: NCR (Delhi, Noida, Greater Noida, Gurugram, Faridabad, Ghaziabad), metros (Mumbai, Pune, Ahmedabad, Chennai, Bengaluru, Hyderabad, Kolkata), industrial hubs (Ludhiana, Surat, Rajkot, Coimbatore, Vadodara, Nashik, Indore, Jaipur, Kanpur, Baddi), and Lucknow and Bhopal: 25 pages | User picked "NCR set", "Big industrial metros" and "Industrial hubs"; Lucknow and Bhopal are in their presence list |
| Navigation | **Not in the header menu.** Reached from one footer link to an index page (`/erp-software`), links between nearby cities, and search results | User asked whether they would be in the menu or only reachable from search; search engines still need ordinary links to find and rank them |
| Presence | Head office: Greater Noida only (the only page with an address and LocalBusiness markup). People on the ground in the user's list, worded neutrally ("a team or partner on the ground") because the user did not say which city has an office, staff or a partner; "Punjab" is stated as the state. Every other city: served remotely, on site when agreed (the deck's model) | User: "HEAD OFFICE GREATER NOIDA ONLY, AND OTHER OFFICES STAFF AND PARTNER IN NOIDA, KOLKATA, PUNE, MUMBAI, BADDI, LUCKNOW, DELHI, PUNJAB, BHOPAL, BANGALORE, CHENNAI AND OTHER CITIES..." |
| Client names | None on city pages | User: "No client names" |
| Indexing | **Indexed** (not drafts), so every city fact must be true and checkable: GST state codes, whether the state levies professional tax, well-known industries and industrial areas. No city statistics, PT slab amounts or e-way bill thresholds | User: "Index them" |
| URL | `/erp-software/<city>`; D4 adds `/ae/erp-software/<city>` on the D2 scheme | Planned in D2 |

## D4 UAE and GCC pages (user, 2026-11-10)

| Decision | Choice | Why |
|---|---|---|
| Countries | **UAE, Saudi Arabia and Qatar** (Oman, Kuwait and Bahrain not now) | User picked "UAE", "Saudi Arabia", "Qatar" |
| What MAVRO supports there | **Confirmed by the user:** UAE VAT invoicing (VAT on sales and purchases, TRN on documents, VAT return figures; UAE corporate tax *not* included), Saudi ZATCA (Fatoora) e-invoicing (QR code, Phase 2 integration), UAE WPS salary files and end-of-service gratuity under UAE labour law, Arabic and the local currencies (AED, SAR, QAR). Nothing else country-specific is claimed (no Saudi or Qatari payroll rules, no UAE e-invoicing) | User ticked all four options as supported today; the plan forbids claiming a country's compliance without the user's confirmation |
| Presence | **None in the Gulf**: served from India (remote implementation, on-site visits when agreed). No Gulf address, no LocalBusiness markup | User: "None, served from India" |
| Contact | Same as India: contact@saisatwik.com, +91 92114 29011 | User: "Same contact as India" |

## D5 high-volume module queries (user, 2026-11-10)

| Decision | Choice | Why |
|---|---|---|
| Modules to lead | **HRMS and Payroll; Accounting with GST; Inventory Management and Warehouse Management** | User picked "HRMS and Payroll", "Accounting + GST", "Inventory + Warehouse" |
| Keyword data | None supplied: queries chosen from public research and how Indian buyers phrase them; re-check against Search Console after launch | User: "No, use public research" |
| Articles | **Yes**: supporting guides on the blog (`posts` in company.ts), each linking to its module page, factual, sources cited, dated, published as SaiSatwik Technologies | User: "Yes, write guides" |
| Comparison pages | **None**: no competitor names anywhere | User: "Not now" (consistent with the earlier left-out competitor table) |

## Blog (user, 2026-11-10)

| Decision | Choice | Why |
|---|---|---|
| Layout | **Wider**: the article column plus a sticky sidebar (contents, CTA) on desktops; tables, charts and figures span the column | User: "THE BLOG SHOULD HAVE MORE WIDTH" |
| Rich content | **Images in between, tables, charts**: module screens (their own alt text, labelled illustrative), tables, bar charts from computed or labelled example data, callouts, steps | User: "THERE SHOULD BE IMAGES IN BETWEEN, TABLES, CHARTS ETC" |
| Search | **Every post built for SEO, AEO and GEO**: one query per post, question-shaped headings with answer-first sentences, key takeaways at the top, a visible FAQ (FAQPage), Article JSON-LD, sources and dates shown | User: "EACH BLOG SHOULD BE FOCUSED WITH SEO AEO AND GEO" |
| Length and readability | **1,500–2,000 words**, short paragraphs (≤ 60 words, ≤ 3 sentences), lists over comma chains; checked by `qa/postcheck.cjs` | User: "EACH BLOG LENGTH SHOULD BE 1500-2000 WORDS, EASY READABILITY, SHORTER PARAGRAPHS" |
| Types | **12 posts: 4 informational, 4 informational + selling, 4 selling** (plan in STATUS.md). Selling posts use deck facts only, no competitor names, no invented numbers | User: "SOME INFORMATIONAL BLOGS, AND SOME WHICH WILL BE WRITTEN TO SELL OUR PRODUCT, AND SOME FOR INFORMATIONAL + SELLING. SO PLAN 12 BLOGS IN TOTAL" |

## Phase 2 and the tracker (user, 2026-11-11)

- "Phase 1 was just the website being complete." Phase 2: redesign the website and its pages; decide which pages stay
  and which go; design the look, heroes and sections; design the location pages; update the content with frameworks
  set from the start (what each page type contains); set up GTM, Google Analytics and Search Console; a framework
  for writing the best possible blogs (importing from GitHub repos is allowed at any step).
- Everything is tracked in one spreadsheet that is current whenever its link is opened, with tabs by area
  (development, content and SEO, pages, etc.), so the boss can see the work. Done work is written in points with
  iterations; future tasks as brief sentences, expanded into points as they start. No Google or Microsoft connector
  is available, so it is a Claude Sheet (claude.ai link, downloads as .xlsx): see CLAUDE.md for its ids.
- The tracker covers all projects, not only this site (user, 2026-11-11): tabs stay by department, with a Project
  column on every tab, so "how many blogs did we post" is one count split by project. Added on my advice: a Projects
  register, a Summary with a project × department table, a Blog posts tab separate from blog tasks, a Project
  management tab for work with no department, and Phase as free text. First other projects: Laminates Customer
  Portal (`portals`), Amazon MTR Portal (`amazon-mtr`), Staffing CRM (`staffing_crm`), filled from their repos.
- SaiSatwik Website is a tracked project (user, 2026-11-13): its blog posts from October and November 2026 are in
  Blog posts, so blog counts split by project (MAVRO Website vs SaiSatwik Website).

## Hosting (user, 2026-12-04)

- Domain **mavro.tech**, domain and hosting both on Namecheap. The site's address is `https://mavro.tech` without
  www (my default; the user did not choose): www and http redirect to it. Pages are served as folders with
  index.html under canonical URLs without a trailing slash (public/.htaccess).
- Updates: an FTP deploy from GitHub on push to main, active once the user adds the FTP secrets; until then, upload
  a zip of dist/ in cPanel.
- **Superseded 2026-12-10: hosting moved to Cloudflare Workers (free)** (user: "Take Namecheap out completely... we
  will do this"). The shared Namecheap plan hit its CPU and I/O limits and pages took minutes from India. Now:
  Worker `mavro-ai` (wrangler.jsonc) serves dist/ built with HOSTING=pages (pages as <path>.html, _headers);
  Cloudflare builds every push to main. Redirect rule www to mavro.tech, Always Use HTTPS, minimum TLS 1.2. The
  GitHub workflow only clears Cloudflare's cache; the FTP upload to Namecheap runs only by hand, as a way back (with
  the DNS A record mavro.tech to 198.54.121.233, proxied). Email and cPanel subdomains still point at Namecheap.

## Explore the modules (user, 2026-12-05)

- "Replace the request a demo button with explore the modules": the header (desktop and mobile) and the hero's
  main button open **/explore**, its own page (user's choice: shareable, back button, search). Demo requests stay:
  the hero's second button, /contact, the closing bands, the Company menu, and the explorer's last step ("Get a demo
  of this setup", which carries the industry and its modules to the form).
- The flow (user): tick-box steps with animation and motion -> a "working on it" animation -> the process followed
  in that industry, **from receiving the order to final delivery and payment** -> Next -> the modules that process
  uses. Four questions ("the sweet spot", user): industry, what you make, how orders come in, what to fix first.
  Answers change the result: what is made changes the tooling and finishing words; distributors add the channel
  portals; export adds export invoicing; "fix first" marks the one or two stages (and their modules) it solves.
- Version 1: printing and packaging only (user: P2P, O2C, finance, portals, production and so on); the other
  eleven industries show as "Coming soon", live industries listed first. A new industry is one more entry in
  `flows` (src/data/explorer.ts).
- **Three designs per section, then a score (user's rule, applies to new sections from now on):** build three
  designs of each section, screenshot them at 1366 and 390, score them, keep the winner and remove the others.
  Score: clarity x3, fits the site x2, works on phones x2, motion x1, accessibility x1, works for every industry x1
  (out of 50). The explorer's scores:
  | Section | A | B | C | Kept |
  |---|---|---|---|---|
  | Questions | cards 47 | chips 39 | rows 41 | cards |
  | Working on it | checklist 43 | process sketch 47 | module tiles 36 | sketch (previews the process next) |
  | Process | horizontal track 36 | timeline 49 | team lanes 40 | timeline |
  | Modules | by business area 44 | your priorities first 47 | by package 36 | priorities first |
- Facts: each stage names only what its modules do on their own pages; the process is the usual run of a printer
  or packaging converter. First draft flagged 8 of 11 stages as "Your priority"; tightened so each "fix first"
  answer marks one or two stages.
- Agriculture and plantations added (user, 2026-12-05: "do for agriculture and plantation next"). Questions: what
  you grow or process (tea/coffee/spices, rubber/timber/forest produce, fruit/vegetables/flowers,
  grains/pulses/oilseeds), who buys (domestic processors and traders, distributors or dealers, buyers abroad), what to
  fix first (plot records and traceability, seasonal workers and wages, inputs, processing and lots, dispatch,
  billing). 11 stages from enquiry to payment, plus "Chain of custody and due diligence" only for buyers abroad;
  facts from the FSC Portal, Roster Ledger, Contract Labour Purchase and HRMS pages. `Flow.words` replaces the
  printing-only `finishing`/`tooling`; `Stage.when` shows a stage only for one "How you sell" answer.

## Screen size (user, 2026-12-05)

- "Remove it... when the screen is too big, the website sections become too big, eliminating the usecase of big
  screens." The root font size no longer grows past 16px on large screens (it was up to 26px, scaling the whole
  page to the window); small laptops (1366 x 768) still shrink to 14px so a section fits. The homepage hero is one
  screen tall only up to 60rem, and inner-page heroes up to 54rem, so tall monitors show the next section instead
  of an empty band. The content stays centred at its maximum width (77.5rem).
- The explorer had picked up eyebrow-style labels (a small uppercase page label, "1 OF 4", team names above step
  titles, uppercase group labels), against "No eyebrow labels" above; removed 2026-12-05: the page name is a
  screen-reader-only H1, "Question 1 of 4" sits beside the progress bar, team names follow the step title, and the
  module groups are normal headings.
- **Process as a snake** (user, 2026-12-05: "i dont want to scroll down, the process should be listing in that
  horizontal way where a horizontal row moves from left to right, and then bends back, and then moves back in the
  next row"). Rows of 4 alternate direction, joined by a line that draws itself and bends outside each row's end;
  the whole process fits one screen at 1024x768, 1366x768, 1440x900 and 1920x1080. Phones keep the vertical
  timeline. Three designs, scored: full cards 40 (never fits a laptop screen), stations on the line 48, compact
  cards with the selected step's details in a side panel 46; **the user chose cards + side panel**, so it stays.
  Hover, focus or click a card to show its text and modules in the panel (below the snake under 1024px).
- The explorer page starts below the fixed header (its heading had sat against the menu bar).
- **Whole process or a part** (user, 2026-12-05: "before this, a question should come, do you want the entire process
  to be fixed or a part of the process... in both cases you will show the entire process... in fix a specific part
  only those modules will be highlighted... if entire process, then the entire modules"). A fourth question, "Do you
  want MAVRO for your whole process, or a part of it?". Whole: "What should MAVRO fix first?" is skipped (4
  questions); the process shows every step with none flagged and the modules screen lists them all alike under "Your
  whole process". Part: the "fix first" question follows (5 questions); its steps are flagged and their modules
  highlighted first. The question is common to every industry (`explorerPage.scope`).
- Single-answer questions move on by themselves (user, 2026-12-05: "choosing ... on question 1, should automatically
  move to next question, and same on question 4; on rest i will have to click next"): clicking an industry or
  whole/part goes to the next screen after a short pause (tick visible). Clicks and taps only: arrow keys select
  radios as they move, so keyboard users go on with Next, which stays on every question. Intro text: "A few quick
  questions" (4 or 5 now).
- **Sugarcane** added to agriculture's "What do you grow or process?" (user, 2026-12-05); its processing words are
  "cane weighing, crushing and processing".
- **Copper and metals** (user, 2026-12-05: "i want one for copper manufacturing ... we have our demo for [a copper
  maker] only, so it should be covered a little well"; "we will show them that we have these modules, and if there
  are some that we dont have, we will mark them coming soon"). Explorer-only industry (not on the homepage list, no
  industry page yet); the client is never named on the page. Questions: rods and bars / wire and conductors /
  strips, flats and busbars / components and profiles; cable, electrical and engineering buyers / distributors or
  dealers / buyers abroad; eight "fix first" answers. 12 stages from enquiry to payment (cathode buying, weighed at
  the gate, melting and casting, rolling/drawing, testing and release, scrap and stock by lot ...), each naming only
  what its modules' pages say. What copper needs beyond the decks is **Coming soon** (`Stage.soon`): metal-linked
  sales and purchase pricing (LME/MCX), customer-owned metal (job work), heat records, die and tooling life, mill
  test certificates, metal balance, scrap remelting and sales, final price settlement, margin per kilo. It shows as
  dashed grey chips in the step's panel (never links) and as a "Coming soon" group after the modules.
  "Coming soon" group, three designs scored (clarity x3, fits x2, phones x2, motion, accessibility, every case):
  dashed cards 42 (look too much like modules), **one dashed panel of rows 44 (kept)**, name chips only 37 (lose
  what each one does). The "+ n coming soon" count on snake cards was dropped: it pushed the 12-stage process past
  one laptop screen.
- **Copper options from the user's notes on the client** (2026-12-05): "What do you make?" is copper and copper-alloy
  rods and bars (CuCr, CuCrZr, CuNi2Si, CuNi, silver-bearing copper), precision-machined components, contacts and
  contact assemblies, short-circuit rings and end bars; "Who buys" adds switchgear, motor and power equipment makers
  and railways, automotive, defence or aerospace. Step 7 is "Forming and machining" (extrusion, drawing, heat
  treatment, machining, brazing, assembly by product). The Coming soon list stays as it is (user).
- **The process on phones is a ladder too** (user, 2026-12-05: "is the your process from order to payment not yet
  optimised in the new ladder design on the phone ... yes build it, 3 designs for phone"). Three phone designs scored
  (clarity x3, fits x2, phones x2, motion, accessibility, every case): two-column cards with a bottom sheet 43 (about
  1.5 screens), two-column cards with the details below 37 (the details end up far below the tapped card), **three
  stations per row 48 (kept)**: the number sits on the line and the title under it, so 12 steps fit one phone screen
  as a ladder. The vertical timeline it replaces scored 39 (about five screens long). Filled number = your priority
  (a key under the ladder says so); the selected step gets a ring; tapping a step shows its text, modules and coming-
  soon items in the panel under the ladder. Tablets and desktops keep the cards.
  **Then (user, 2026-12-05): "keep the ladder as it is, the 3 in one row, but when clicked on each, the detail should
  come from bottom"**: tapping a station slides its details up in a sheet over a dimmed page (closed by the cross,
  a tap outside or Escape; focus goes to the cross and back to the station). No panel under the ladder on phones.
- **The modules screen on phones** (user, 2026-12-05: "optimise the modules that run it screen as well for phone").
  It was about four screens of full-width cards plus a two-row button bar. Three designs scored: **two-column tiles,
  icon and name 45 (kept)**, compact rows with a one-line summary 45, folding groups 42 (hides the coming-soon list a
  demo should show). Tiles and rows tied; tiles won on length (about 1.7 screens, against 3) and the user's wish for a
  less bulky site. Group headings carry a count; "Your priority" flags and "Runs:" lines are dropped on phones (the
  group says it); coming soon shows as dashed name chips. The bar is one row: an arrow back to the process and the
  demo button; "Start again" sits after the list. Tablets and desktops unchanged.
- **More industries, one by one** (user, 2026-12-06: "continue adding other industries explore the modules sections, one
  by one"). Each flow names only what its modules' pages say; titles stay short (a `{word}` goes in the text, not
  the title, when several answers would make the title long), so 12 steps still fit one screen.
  - **Manufacturing** (2026-12-06): parts, assemblies, castings/forgings/moulded, products made to stock; OEMs,
    distributors, buyers abroad; 8 "fix first" answers; 12 steps including inspection on receipt, the shop floor and
    machines and maintenance.
  - **Distribution** (2026-12-06): FMCG, electricals/hardware/building products, industrial supplies, own brand;
    distributors, dealers and retailers, institutions, online; 12 steps from new outlets and beat plans to scheme claims
    settled. "Channel orders" shows only for distributors, dealers or online (`Stage.when` now takes a list).
  - **Pharma and healthcare** (2026-12-06): formulations, APIs, devices, nutraceuticals; distributors, hospitals,
    brand owners (contract), buyers abroad; 12 steps with approved suppliers and audits, quarantine, batch records, QC
    release, SOPs and training, FEFO, and complaints and audits.
  - **IT and professional services** (2026-12-06): projects, managed services, SaaS, consulting; clients in India or
    abroad; 12 steps from leads to costs and budgets. "Plans and renewals" shows only for SaaS or managed services
    (`Stage.when` now also matches "What you make" answers).
  - **Retail and ecommerce** (2026-12-06): fashion, electronics, beauty/home/personal care, food and groceries;
    marketplaces and quick commerce, own online store, retailers and dealers, own stores; 12 steps from online orders to
    settlements. "Online orders", "Retailer orders" and "Store replenishment" show only for their channel; return-to-origin
    and marketplace payout reconciliation appear as extras for marketplace sellers.
  - **Logistics** (2026-12-06): truckloads, distribution and last mile, cold chain, warehousing and 3PL; own fleet or
    hired vehicles (the second question asks whose vehicles run the trips, not who the customers are); 12 steps from
    enquiries to collections. "Warehousing" shows only for 3PL, "Transporter bills" only for hired vehicles, and
    "Maintenance and running cost" only for an own fleet.
  - **Textiles and apparel** (2026-12-06): yarn, fabric, garments, home textiles; brands and mills, wholesalers, own
    brand online, buyers abroad; 12 steps including job work (job-work challans under GST Rule 45 and ITC-04 data, a
    Warehouse Management fact) and contract workers (the two contract labour portals).
  - **Food and beverage** (2026-12-06): packaged foods, dairy and frozen, beverages, ingredients; distributors, online,
    hotels and food makers, buyers abroad; 12 steps with quarantine, QC release, expiry, FEFO picking with each
    customer's minimum shelf life, Legal Metrology checks at packing, claims (distributors only) and complaints.
  - **Chemicals** (2026-12-06): speciality, paints and coatings, bulk and process, agrochemicals; other manufacturers,
    dealers, buyers abroad; 12 steps with approved and audited suppliers, batch records, QC release, specifications and
    licences, and safety training. No hazardous-goods claims: the module pages have none.
  - **Construction and real estate** (2026-12-06): construction for clients, development, property and leasing; the
    second question asks who works on the sites (own staff, contract workers, subcontractors); 12 steps from contracts to
    insurance. Project steps show only for construction or development, "Properties and leases" only for leasing.

## Footer: navy (user, 2026-12-06)

The user: "first fix the footer...it shouldnt be white and plain". Three designs, scored at 1366 and 390 (clarity x3,
fits x2, phones x2, motion x1, accessibility x1, every case x1):

| Design | Clarity | Fits | Phones | Motion | A11y | Every case | Total |
|---|---|---|---|---|---|---|---|
| **A. Navy, logo on a white tile, brand-sweep hairline on top, soft blue and violet glows (kept)** | 4 | 5 | 4 | 3 | 5 | 5 | **43** |
| B. Light brand gradient, brand and contact on a white card | 4 | 4 | 4 | 3 | 5 | 4 | 40 |
| C. Light brand bar with logo and contact, columns on navy below | 4 | 3 | 4 | 3 | 5 | 3 | 37 |

A matches the navy CTA band that ends most pages. The logo stays on a light surface, as the logo rule requires. B was
still light and close to plain, and its card made the address wrap. C split the footer into two bands and squeezed the
contact row. Links are light on navy, turning white on hover; contact icons are cyan; the focus ring is cyan in the
footer because blue is too faint on navy. axe is clean on the footer on /, /explore and a module page.

## Plan changes (user, 2026-12-05)

- **MAVRO AI section: dropped** ("remove this"). It had been parked since 2026-10-22; do not build it or raise it again
  unless the user does.
- **Redesign pass next:** "we will plan on making our current website much better design wise, and look less bulky,
  because currently there is a lot of redundancy, and the website is too content heavy, and also at a lot of places
  things feel ai like". Plan first, then build.

## Homepage redesign (DES-19), 2026-12-07

User: "redesign the homepage... the content on it... which sections should stay and which should go... the
unnecessary eyebrow texts and subtexts which add redundancy... three designs per section... all should be good
and you will choose the best."

**Phase 1, content (done):** 12 sections to 10, 13.9 screens to 11.3 at 1366.
- Cut: Platform intro (repeated Explore), Why MAVRO (each point repeated another section; compliance and security
  live on /security-and-compliance and in the FAQ).
- Cut inside sections: every section lede that only restated its headline (Showcase, Explore, Workflow, Connect,
  Implementation, FAQ); the Explore panel's small label over the module name; "Modules to see" in Industries;
  both mid-page CTA bars ("Not sure which modules you need?", "Running SAP, Oracle or Tally?"), which repeated the
  demo; the Implementation navy support strip (repeated the "Support after go-live" phase).
- Kept, shortened: hero lead, Industries lede (explains "configured middle"), stories lede (says clients are
  anonymised), demo lede.
- Kept labels that carry facts, not eyebrows: the workflow's sample-order caption (marks the data illustrative),
  the Connect diagram's column names.

**Phase 2, design:** each kept section gets three strong designs, scored, the best kept (scores below as they land).

Scores (clarity x3, fits the site x2, phones x2, motion x1, accessibility x1, every case x1; out of 50). Designs
are built in the dev-only lab (`/_lab?s=<section>`, src/lab/) and the losers deleted.

| Section | Winner | Runners-up |
|---|---|---|
| Showcase | **Theatre (user's pick, 2026-12-07)**: centred headline, the five teams as tabs, one wide framed screen, the team's promise in a caption card over the screen's corner (under it on phones; the tabs wrap there). Scored Theatre 41 / Deck 47 / Bleed 43; the user chose Theatre over the top score ("go with this"), so Deck (live for a few hours) was replaced | Deck 47 (team list touring itself beside a deck of stacked screens), Bleed 43 (screen running off the right edge with a dock of teams over it) |
| ERP Connect | **Circuit 47**: the four ERPs converge on a glowing MAVRO Database, the app and then office, plant and field fan out; the line the app never takes (straight to the ERP) is dashed and crossed out; packets run the wires; the five benefits as one row without boxes; phones get the same architecture top to bottom | Split 42 (benefits numbered on the left, a vertical diagram on the right; diagram reads smaller), Board with benefit tabs 36 (the old board; tabs hide four of the five benefits) |
| Explore the platform | **Platform map 46**: the three packages as isometric plates stacked on the shared data, each with its tab beside it; picking one lifts its plate and lays out its featured modules as cards that say what each does and open its page, the whole package one card further; no screens (the Showcase above has them), so it no longer repeats the list-plus-screen pattern; #modules, #portals, #premium and data-module links still pick the package (and mark the module) | Bento 40 (feature tile with the screen plus tiles that swap in; tiles read as links but act as switches), Index 39 (big package numbers, module chips, one wide story with a bleeding screen; close to the old design, lots of empty space) |
| Workflow | **Rail (user's pick, 2026-12-07)**: no box; one line draws itself through seven stations that light up in turn, each with its module, step, one line and the document it adds (SO-24817 … INV-6120); vertical below 1024; the second headline line in the gradient (Explore above is soft). Scored Rail 40 / One document 47 / Loop 35; the user chose Rail ("go for this"), replacing One document | One document 47 (the order filling in beside the step list), Loop 35 (a ring of seven stations around the order) |
| Industries | **Lens 47**: one order track; the shared ends (enquiry, quotation, order; invoice, payment) stay put and the configured middle, a brand-tinted zone, changes as the visitor picks an industry chip; under it the industry's one-line story, its modules and its page; the headline's idea made literal | Split 38 (industry list left, story, points, flow and modules right; dense), Cards 37 (every featured industry as a card with its own middle; clear but 2.5 phone screens) |
| Implementation | **Calendar (user's pick, 2026-12-07)**: the four phases with their points as the key, beside the first month as thirty day tiles coloured by phase, day 15 (first go-live) and day 30 (live) marked, support after; phase colours changed to four clearly different tokens (violet, blue, navy, deep cyan) since violet and indigo read alike. Scored Countdown 45 / Calendar 44 / Plan 34; the user chose Calendar ("go with calendar") | Countdown 45 (a big 30 in a ring beside the phases), Plan 34 (one Gantt with clickable bars) |
| Customer stories | **Results 46**: the three results lead as large figures (each before struck through, the after in the gradient), with the project, client and sector, and what was built below a rule; the full stories stay on /customers | Ledger 42 (one row per story with before, after and build; long on phones), Spotlight 40 (tabs per result; hides two of the three stories) |
| FAQ | **Answers first (user's pick of a second round of three, 2026-12-07)**: the four most-asked questions (what MAVRO is, SAP/Oracle/Tally, how long, cost; `faq.top` in home.ts) answered openly in cards, the other twelve in two columns that open in place; contact line beside the headline. The user asked for "a better faq section" after Reader went live | Round 2: Conversation 44 (topics beside a chat thread), Handbook 43 (grouped under five topics, sticky headline). Round 1: Reader 45 (live briefly), Topics 43, Search 38 |
| Demo | **Open page 47**: no dark panel; the headline with its gradient line, the three things a demo gives and direct contact in the page, the form on a paper card; light, so the page no longer closes navy-into-navy above the footer; the same block on /contact | Agenda 44 (the navy panel with the three as numbered steps; a third dark block in the last four), Centre stage 41 (centred head, a strip of three, the form centred; longer and the form floats) |

Neighbouring headlines differ in treatment (a site rule: no two adjacent sections share a headline style): with the Demo headline in the gradient, the FAQ headline became the drawn marker and Workflow's second line the gradient (Explore above it is soft).
