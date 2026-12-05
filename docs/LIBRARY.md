# Section library

Every page is assembled from the blocks in `src/blocks/`. A new kind of section is added here, documented below,
and then reused; no one-off page layouts (SITE-PLAN.md section 4). See them all with sample data at
**http://localhost:5180/_library** (dev server only; never built). Check it like any page:
`qa/measure.html?path=/_library`.

## Assembling a page

```tsx
<PageHero variant="module" chip={{ label: 'Base modules', tier: 'base' }} title="Order to Cash" lead="…"
  actions={[{ label: 'Request a demo', interest: 'Base modules' }, { label: 'See the screens', href: '#screens' }]}
  visual={<ScreenFrame variant="bleed" screen="o2c" alt="…" note="Illustrative data" eager />} />
<Section id="capabilities" title="…" rest="…" treatment="soft" lead="…">
  <CapabilityTiles tiles={…} />
</Section>
…
<FaqBlock id="faq" title="…" items={…} />
<CtaBand title="See Order to Cash" rest="on your own data." body="…" label="Request a demo" interest="Base modules" />
```

Content comes from data files (`src/data/`), never from the page component.

### The module page template

`src/pages/ModulePage.tsx` renders every module page from its content file (`src/data/modules/content/<slug>.ts`)
and the shared headings in `src/data/modules/template.ts`. Ten sections, tones and treatments fixed:

| # | Section (id) | Block | Tone | Treatment |
|---|---|---|---|---|
| 1 | Hero (`top`) | PageHero `module`: package chip, H1, tagline, demo (package ticked, module in the message) + "See the screens"; the lead screen runs off the window's right edge and is cut by the hero's bottom edge (no plate, no border lines), the phone screen in a drawn device in front | hero | none (H1 is the name) |
| 2 | Capabilities | CapabilityTiles in the tier colour, figures from the screens | white | soft |
| 3 | Screens | ScreenTour, the module's 3–4 screens, then "Also in <module>": its other views (views.ts) | paper | mark |
| 4 | What it does / why it matters | WhatWhy | white | grad |
| 5 | Where it sits (`flow`) | FlowStrip: feeds it / module / it feeds, each node with what passes. Portal pages: the ChainDiagram (portal lit) beside the FlowStrip (`.mp__portal`), stacked under 1024px | paper | soft |
| 6 | Who uses it (`audience`) | Audience: industry cards with a coloured band, who it is and what the module does there; the people who work in it with an avatar, their task and the view they work in | white | mark |
| 7 | Built on the platform | PlatformStrip with `module`: the module stands on the platform, a hairline rail into all eight features | paper | grad |
| 8 | Related modules | ModuleCards (four: one row on desktops), each with that module's lead screen (its content's first screen, else `leads.ts`), cropped past the sidebar | white | soft |
| 9 | FAQ | FaqBlock + FAQPage JSON-LD (routes.ts) | paper | mark |
| 10 | CTA | CtaBand | night | grad |

Links to modules, industries and packages without a page yet render as plain labels or fall back to their homepage
section (src/links.ts), so a module page never links to a missing page.

### Rhythm rules (every page)

- **Backgrounds alternate** white / paper (`tone`). At most one `night` band per page, plus the closing `CtaBand`.
- **Headline treatments vary** between neighbours: `soft` (grey), `grad` (brand sweep), `mark` (marker), `plain`
  (one colour, centred sections). Neighbouring sections never share one.
- **One H1 per page**: `PageHero` renders it; every `Section` heading is an H2.
- Sections about 0.75–1.2 screens on desktop (`CtaBand` is a band, about 0.4).
- No eyebrow labels; tier colours (Base blue, Portals cyan, Premium violet); tokens and rem only.
- A dark `PageHero` keeps the header solid white, so the logo stays on a light surface.
- A block drawn for the night band (e.g. `ConnectBoard`) can sit in a light section inside `.night-panel` (base.css),
  a dark rounded card with the night tokens, when the page's one night band is used elsewhere (ERP Connect: the hero).

## Blocks

| Block | File | Props (main) | Used on |
|---|---|---|---|
| `Section` | Section.tsx | `id`, `tone`, `title`, `rest`, `treatment`, `lead`, `layout` (split/stack/center), children | Every section that is not a full block itself |
| `SectionHead`, `Headline` | SectionHead.tsx | heading parts; `level` 1 or 2. Also exports `Tone`, `Treatment`, `sectionClass` | Inside the blocks |
| `PageHero` | PageHero.tsx | `variant` (module, industry, package, solution, simple), `tone` (light/dark), `chip` {label, tier, icon}, title parts, `lead`, `actions` (first primary; `href` or a demo `interest`), `facts`, `visual` | Every page below the homepage |
| `Breadcrumbs` | Breadcrumbs.tsx | none: reads the route's `crumbs` (routes.ts), so it matches the BreadcrumbList JSON-LD | Inside PageHero |
| `ScreenFrame` | ScreenFrame.tsx | `screen` (a homepage screen or `<slug>/<file>`), `alt`, `sizes`, `variant` (contained/bleed), `note`. Bleed: the container must be relative, clip and have a height; `--sframe-w` sets the width | Everywhere screens appear; Explore (bleed) |
| `ScreenTour` | ScreenTour.tsx | `screens` [{screen, title, caption, alt}], `note`, `id`, `more` {label, views} (the module's other views) | Module, industry, platform |
| `CapabilityTiles` | CapabilityTiles.tsx | `tiles` [{icon, title, body, figure?, points?, link?}] (`points`: ticked short lines under the body; `link` {label, href} at the foot, e.g. the module that makes the record), `tier`, `columns` (3: six as 3 × 2; 5: one row of five) | Module, package, ERP Connect, industry, implementation, security |
| `RolloutCard` | RolloutCard.tsx | `title`, `span`, `phases` [{when, icon, title}] (the homepage plan), `foot`: the phases on a brand rail, a hero visual | Implementation hero |
| `MigrationMap` | MigrationMap.tsx | `from`, `to`, `rows` [{icon, area, today, to [{name, note?, href?, icon?}]}]: today's workaround struck through → the modules that replace it, linked; stacks below 1024px | Implementation (migration plan) |
| `ScreenPoints` | ScreenPoints.tsx | `screen`, `alt`, `note`, `points` [{icon, title, body}]: a product screen beside the controls it shows | Security (access and audit) |
| `FigureBand` | FigureBand.tsx | `figures` [{value, label}], `controls`: big figures in the brand sweep over a ticked row of controls. Dark band only | Security (data protection) |
| `WhatWhy` | WhatWhy.tsx | `what` {title, body}, `why` {title, points} | Module |
| `Audience` | Audience.tsx | `industries` [{name, icon, who, note, href or null}], `roles` [{name, task, works?}], `labels` {industries, roles, works, see}, `screensHref` | Module (who uses it) |
| `FlowStrip` | FlowStrip.tsx | `stages` [{label?, nodes [{name, href?, icon?, note?, kind?}]}] (`note`: what passes along the link), `layout` (columns/chain), `legend`, `note`. Kinds: shared, configured, current | Module (where it sits), industry (order flow), package |
| `ModuleCards` | ModuleCards.tsx | `cards` [{name, summary, icon, tier, href or null, screen?, alt?}], `more` (link label); exactly four or eight cards run four across on desktops | Package, industry, related modules |
| `IndustryGrid` | IndustryGrid.tsx | `cards` [{name, icon, who, title, modules? (names, as chips), href or null}], `more` (link label, followed by the industry's name): three across on desktops, two on tablets, one on phones | Industries hub, city index (`/erp-software`) |
| `FactCard` | FactCard.tsx | `title`, `subtitle?`, `icon`, `rows` [{icon, label, value, note?, href?}], `chipsLabel?`, `chips` [{label, icon?, href?}]: a page's key facts as a hero visual (PageHero `variant="solution"`), same language as the Contact card | City and Gulf pages, industries hub, city index, blog |
| `Explorer` | explorer/Explorer.tsx (+ Choices, Working, Process, Modules, explorer.css) | none: reads `src/data/explorer.ts`. The /explore flow: tick-box questions (cards with drawn ticks), a "working" moment where the process sketches itself, the process as a timeline with module chips and priority flags, then the modules with priorities first. Each design chosen from three by score (DECISIONS.md) | /explore |
| `ArticleList` | ArticleList.tsx | `items` [{href, title, summary, meta?}]: one card per article at a readable width, arrow on the right | Blog list, module page guides |
| `SourceList` | SourceList.tsx | `sources` [{label, url}], `checked` (date), `title`: a numbered list of sources with the date the facts were checked, shown on the page | Blog articles |
| `ArticleBody` | ArticleBody.tsx | `takeawaysTitle`, `takeaways`, `sections` [{id, heading, blocks}]; block kinds `p`, `list` (ordered?), `table` (caption, head, rows, note?), `figure` (screen, alt, caption, note), `chart` (BarChart props), `callout` (tip/note/warning), `steps`. Sections and takeaways carry `data-words` for qa/postcheck.cjs | Blog articles |
| `BarChart` | BarChart.tsx | `title`, `caption`, `categories`, `series` [{name, values}], `format` (inr/number/percent/days), `layout` (stack/group): HTML bars with focusable tooltips, a legend for 2+ series and a "Show the numbers" table; palette blue, cyan-600, violet | Blog articles |
| `Toc` | Toc.tsx | `title`, `items` [{id, label}]: a nav of the article's sections | Blog article sidebar |
| `RichText` | RichText.tsx | `text` with `[label](/path)` links; `plainText()` strips them (JSON-LD, word counts) | Inside ArticleBody |
| `PlaceLinks` | PlaceLinks.tsx | `places` [{name, href}], `label` (before each name, e.g. "ERP software in"): pills with a pin, wrapping | City pages (nearby cities) |
| `PlatformStrip` | PlatformStrip.tsx | the eight features of deck slide 12 (`data/platform.ts`), identical everywhere; optional `module` {name, icon, tier, label} draws the module on top, wired into the features. Light or night band | Every module page, platform |
| `ChainDiagram` | ChainDiagram.tsx | `title`, `nodes` [{id, name, icon, link}], `core`, `active` (omit to light every portal), `badge` | Homepage Explore (Portals), portal pages, Portals package page |
| `HeroScreens` | HeroScreens.tsx | `lead` {screen, alt}, `behind?`, `phone?`, `note`. A package or platform hero's visual for PageHero `variant="module"`: the lead screen bleeding off the edge, a second module's screen standing behind it (hidden under 1024px), a phone in front | Package pages, platform |
| `PortalLayers` | PortalLayers.tsx | `portals` [{name, layer, who, body, points, href, screen?, alt?}], `more`. One row per portal beside the ChainDiagram | Portals package page |
| `PackagePlate` | PackagePlate.tsx | optional `tier` (base, portal, premium): the platform diagram's isometric plates (geometry in `blocks/plates.ts`, shared with the homepage `PlatformIntro`) with that tier lifted and the rest faded; none lifts nothing. Decorative | Package hero, platform hero |
| `PackageStack` | PackageStack.tsx | `tiers` [{tier, name, blurb, count, icon, tiles, href or null}] (`packageTiers()` in pages/module-card.ts), `foundation` {name, body}, optional `current` + `here`, `go`: the platform plates with each package's card level with its plate, a leader line between; pointing lifts the plate; current tier lifted and marked. Stacks below 1024px | Package pages (how packages combine), platform |
| `IntegrationHub` | IntegrationHub.tsx | `data` {sides [interfaces, connectors], hub {name, note, points}}, optional `callout` node: two columns of cards wired into a gradient platform card, packets on the wires while on screen; stacks below 1024px | Platform (integrations) |
| `PremiumSpotlight` | PremiumSpotlight.tsx | `groups` [{name, modules [{id, name, icon, href}]}], `features` (by module id, from `premiumFeatures`), `seeLabel`. Grouped list left, panel right, arrow keys; no kicker, no "Premium" tag. Night band | Premium package page |
| `PhoneRow` | PhoneRow.tsx | `shots` [{screen, alt, title, caption}] (phone screens, `platform/<name>`), `note` | Platform (mobile app) |
| `ConnectBoard` | ArchitectureDiagram.tsx | `data` (the ERP Connect board: systems, broker, app, users, rule), optional `focus` (BoardPart[]: the parts a step-through lights; the rest dims). Dark band or `.night-panel` only | Homepage, ERP Connect |
| `SyncSteps` | SyncSteps.tsx | `board`, `steps` [{dir out/back, title, body, parts}], `label`, `directions`, `prev`, `next`: the board in a `.night-panel` with five step tabs (two groups: to the ERP, back), arrows and arrow keys; the board lights each step's parts | ERP Connect (architecture) |
| `ErpSystems` | ErpSystems.tsx | `systems` [{name, detail, icon, line}], `users` {label, groups}: a card per ERP (names as text, no logos) bracketed into one gradient MAVRO app pill | ERP Connect (who it is for) |
| `GapColumns` | GapColumns.tsx | `gaps` [{icon, title, tag, points}]: three columns, the gap in one marked line, then what it causes with crosses | ERP Connect (gaps) |
| `SwimlaneFlow` | SwimlaneFlow.tsx | `lanes` [two {id, name, note}], `zones` [{name, summary, steps [{name, lane (id or 'both'), note?, scan?}]}], `legend`, `close?`, `link?`: zone tabs; each step in its system's lane on one stepped line, shared steps across both lanes, control points ringed. Stacks below 768px, each step tagged with its system | ERP Connect (SAP Business One) |
| `LayeredArchitecture` | ArchitectureDiagram.tsx | `data` {layers (icon, name, note, items, packages?), security} (deck slide 11, `data/platform.ts`), optional `packages` (tier pills for the layer marked `packages`): numbered layers inside a security perimeter, controls on a navy foot | Platform, security |
| `Timeline` | Timeline.tsx | `data` {label, span, milestones, phases, after, ongoing} | Homepage, implementation, ERP Connect |
| `StoryCards` | StoryCards.tsx | `stories` (type `Story`); two share the width, one keeps a card's width. Dark band only | Homepage, customers, industry |
| `StoryFeature` | StoryFeature.tsx | `stories` (type `Story`), `labels` {challenge, built, delivered, modules, result}: one wide card per story, the result on navy beside the story; stacks below 1024px | Customers |
| `ResultCard` | ResultCard.tsx | `stories`, `title`: the results (before struck, after in the brand sweep) on a navy card, a hero visual | Customers hero |
| `LogoWall` | LogoWall.tsx | none: all clientele logos (`clients` in home.ts) in tiles, grey until hovered | Customers |
| `ContactCard` | ContactCard.tsx | `title`, `rows` [{icon, label, value, href?, lines?}]: email, phone, office, a hero visual | Contact hero |
| `Prose` | Prose.tsx | `sections` [{heading?, paragraphs}], `updated?`: long-form text at a readable measure | Company, Privacy, Terms, blog posts |
| `TrustPanel` | TrustPanel.tsx | `data` (compliance + security), `variant` (card with tabs / expanded), `id` | Homepage Why MAVRO (card); security, platform (expanded) |
| `BeforeAfter` | ComparisonTable.tsx | `before`, `after`, `rows` [{before, after}] | ERP Connect |
| `DataTable` | ComparisonTable.tsx | `caption`, `columns` [{key, label}], `rows` (cells: text or {level, text}) | Implementation (risks) |
| `FaqBlock` | FaqBlock.tsx | a full section: `id`, `tone`, title parts, `lead`, `items` [{q, a, link?}], `more`. Give the route `faqPage(url, items)` (seo/schema.ts) | Homepage and every page's own FAQ |
| `CtaBand` | CtaBand.tsx | a full dark section: title parts, `body`, `label`, `interest`, `module` (module pages: named in the form's message) | The close of every page below the homepage |
| `ClientBand` | ClientBand.tsx | none: the clientele logos (`clients` in home.ts) | Homepage hero, module heroes (PageHero `band`) |
| `InlineCta` | InlineCta.tsx | `title`, `body`, `label`, `interest`, `tone` | Homepage, long pages |
| `DemoLink` | DemoLink.tsx | `interest`, children. On a page with the form (`formPages` in routing.tsx: homepage and Contact) it scrolls to `#demo` and ticks by event; elsewhere links to Contact's form, `/contact?interest=…#demo` (the form reads it) | PageHero, CtaBand, InlineCta |
| `DemoPanel` | DemoPanel.tsx (+ `demo/DemoForm.tsx`, `demo/prefill.ts`) | none: the demo request, pitch and direct contact beside the form (`demo` in home.ts), `id="demo"`. Moved from sections/ in Phase 26; class names kept (`demo__`) | Homepage close, Contact |

Class prefixes of blocks taken from the homepage keep their old names (`faq__`, `proof__` for story cards,
`impl__` for the timeline, `cx__` for the board, `pc__` for the chain, `trust__`) so the homepage markup did not
change. New blocks: `ph` (page hero), `crumbs`, `sframe`, `tour`, `cap`, `ww`, `aud`, `fs`, `mc`, `pstrip`, `arch`, `ba`,
`dt`, `cta`, `ig` (industry grid), `places`, `alist`, `sources`, `fcard`.

## Adding a block

1. `src/blocks/<Name>.tsx` + `<name>.css`; props typed, content passed in (or read from `src/data/`).
2. Add it to the gallery (`src/library/Library.tsx`, sample data in `src/library/samples.ts` from the decks).
3. Check the gallery at the nine sizes (`qa/measure.html?path=/_library`) and at 1440×900, 1366×768, 390×844.
4. Add a row above.

### The package pages, the Platform overview, ERP Connect, the industry pages, Implementation and Security

`src/pages/PackagePage.tsx` renders `/platform/base`, `/platform/portals` and `/platform/premium` from
`src/data/packages.ts`; `src/pages/Platform.tsx` renders `/platform`. Sections and tones:

| Page | Sections (tone / treatment) |
|---|---|
| Package | Hero `module` with `HeroScreens` and the client band → every module as `ModuleCards` under a header row per business area (Portals: `ChainDiagram` beside `PortalLayers`) (white / soft) → package-specific: Base `FlowStrip` one record, Portals `ChainDiagram` with every portal lit, Premium `PremiumSpotlight` (paper, paper, night / mark, mark, grad) → `PackageStack`, current tier lifted (white / grad; soft on Premium, after its grad night band) → FAQ (paper / mark) → CTA |
| Industry | `src/pages/IndustryPage.tsx`, one template for `/industries/<slug>`: the homepage card (`industries.list`) gives headline, points, flow stages and first modules; `src/data/industries.ts` the rest. Hero `module` with an industry chip, `HeroScreens` (the industry's own screen) and the client band → `GapColumns` (white / soft) → `FlowStrip` in four groups, shared and configured, every stage linked to its module (paper / mark) → `ModuleCards`, eight in rows of four (white / grad) → compliance `CapabilityTiles` 3 × 2 (paper / soft) → matching `StoryCards` (night / grad; left out when none match) → FAQ (white / mark) → CTA. The build stops if a module card has no page |
| Customers | `src/pages/Customers.tsx`: hero `solution` with `ResultCard` → `StoryFeature` (paper / grad) → `LogoWall` (white / soft) → CTA |
| Contact | `src/pages/Contact.tsx`: hero `solution` with `ContactCard` → `DemoPanel` → what happens next `CapabilityTiles` (paper / mark) |
| Company, Privacy, Terms, blog, careers | `TextPage.tsx`, `Blog.tsx`, `Careers.tsx`; routes exist only once their content does (src/data/company.ts) |
| Implementation | `src/pages/Implementation.tsx`, content `src/data/implementation.ts` + `implementation` in home.ts. Hero `solution` with `RolloutCard` → `Timeline` (white / soft) → support model `CapabilityTiles` with points (paper / mark) → `MigrationMap` (white / grad) → risks `DataTable` (paper / soft) → ninety days after `CapabilityTiles` (white / mark) → FAQ (paper / grad) → CTA |
| Security and compliance | `src/pages/Security.tsx`, content `src/data/security.ts` + `why.trust` in home.ts. Hero `module` with `HeroScreens` (GST returns, roles and audit behind) → `LayeredArchitecture` (white / soft) → `ScreenPoints` access and audit (paper / mark) → India compliance `CapabilityTiles` with points and module links (white / grad) → `FigureBand` data protection (night / soft) → FAQ (paper / mark) → CTA |
| ERP Connect | Hero `module` dark with `HeroScreens` (boutique approvals app on SAP + phone approval) → `ErpSystems` (white / soft) → `GapColumns` (paper / mark) → `SyncSteps` in a `.night-panel` (white / grad) → `CapabilityTiles` five with points (paper / soft) → `BeforeAfter` (white / mark) → `SwimlaneFlow` B1 and MAVRO (paper / grad) → `Timeline` 25–30 days (white / soft) → FAQ (paper / mark) → CTA. Page: `src/pages/ErpConnect.tsx`, content `src/data/erp-connect.ts` |
| Platform | Hero `module` with `HeroScreens` → `LayeredArchitecture` (paper / soft) → `PlatformStrip` (white / mark) → `PackageStack` (paper / grad) → `PhoneRow` (white / soft) → integrations `IntegrationHub` with an ERP Connect callout (paper / mark) → FAQ (white / grad) → CTA |

Module cards come from `pages/module-card.ts` (`cardFor`), shared with the module page's related modules; a package
page stops the build if a card has no page.
