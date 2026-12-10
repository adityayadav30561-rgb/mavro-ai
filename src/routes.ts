import type { ComponentType } from 'react';
import { blogPage, careersPage, companyText, contactPage, customersPage, openings, privacyText, termsText } from './data/company';
import { postFor, postIndex, postPath } from './data/posts';
import { erpConnect } from './data/erp-connect';
import { faq, industries } from './data/home';
import { implementationPage } from './data/implementation';
import { cities, citiesIndex, cityPath, cityTemplate, states } from './data/cities';
import { gccCountries, gccPath } from './data/gcc';
import { industriesHub, industryContent } from './data/industries';
import { securityPage } from './data/security';
import { contentFor, contentSlugs, entryBySlug, loadContent, modulePage, moduleSlugs, packs, type ModuleSlug } from './data/modules';
import { notFound } from './data/pages';
import { explorerPage } from './data/explorer';
import { packageContent, platformPage } from './data/packages';
import { site } from './data/site';
import type { Crumb } from './routing';
import { faqPage, moduleSoftware } from './seo/schema';
import { setPaths } from './links';
import { loadPageModule } from './page-loader';

/*
 * Every page of the site, in one table. The same entries drive:
 *
 *   - the server render and the prerender (scripts/prerender.mjs writes one HTML file per route)
 *   - the head of each page (src/seo/head.ts: title, description, canonical, Open Graph, JSON-LD)
 *   - sitemap.xml (routes with `inSitemap`)
 *   - the browser, which hydrates the route for location.pathname (src/entry-client.tsx)
 *
 * A route names its page module in src/pages/ (`page: 'Home'` is src/pages/Home.tsx, exporting `Page`). Each page
 * module is its own chunk, so a page only loads the code it uses (the homepage's three.js scene stays on the
 * homepage). Adding a page: write src/pages/<Name>.tsx, add a route here.
 */

export interface Route {
  /** Clean URL: lowercase, hyphenated, no trailing slash ('/' for the homepage). */
  path: string;
  /** Page module in src/pages/, without the extension. */
  page: string;
  title: string;
  description: string;
  /** Breadcrumb trail below Home, ending with this page (BreadcrumbList JSON-LD). Empty on the homepage. */
  crumbs: Crumb[];
  /** Page-specific schema.org nodes, added to the site-wide graph (Organization, WebSite). */
  schema?: () => Record<string, unknown>[];
  /** Listed in sitemap.xml and open to indexing. Hidden and utility pages set false (noindex). */
  inSitemap: boolean;
  /** Sitemap priority (default 0.8). */
  priority?: number;
  /** Language and region of the page (`<html lang>`, og:locale, hreflang); India (site.locale) unless set (D4). */
  locale?: { lang: string; og: string };
  /** The articles (src/data/posts/) the page reads; loaded before it renders, like `content`. */
  posts?: readonly string[];
  /** The modules whose content (src/data/modules/content/) the page reads; loaded before it renders. */
  content?: readonly ModuleSlug[];
  /** Draft content to replace before launch (an industry page's `draft`); such a route is noindex, out of the
   *  sitemap, and the build lists it. */
  draft?: string;
}

const home: Route = {
  path: '/',
  page: 'Home',
  title: site.title,
  description: site.description,
  crumbs: [],
  inSitemap: true,
  priority: 1,
  // The FAQ section (the same text as the visible questions, as search engines require). The product itself
  // (SoftwareApplication) is on every page, in seo/head.ts.
  schema: () => [
    faqPage(`${site.url}/#faq`, faq.items),
  ],
};

/** Served for any URL that has no route; written to dist/404.html. */
export const notFoundRoute: Route = {
  path: '/404',
  page: 'NotFound',
  title: notFound.seo.title,
  description: notFound.seo.description,
  crumbs: [],
  inSitemap: false,
};

/**
 * One page per module with content (src/data/modules/content/), all on the module template (src/pages/ModulePage.tsx).
 * The trail runs Home / package / module; the package crumb links to its homepage section until the package page
 * exists. Each page carries the module as a SoftwareApplication (part of MAVRO) and its FAQ.
 */
const moduleRoutes: Route[] = contentSlugs.map((slug) => {
  const entry = entryBySlug(slug);
  const pack = packs[entry.pack];
  const path = modulePage(entry);
  // Title and description are read from the content, which the prerender loads first; the browser never reads them.
  const content = () => contentFor(slug)!;
  return {
    path,
    page: 'ModulePage',
    get title() {
      return content().seo.title;
    },
    get description() {
      return content().seo.description;
    },
    crumbs: [
      { name: pack.name, path: pack.page, fallback: `/${pack.href}` },
      { name: entry.name, path },
    ],
    inSitemap: true,
    content: [slug],
    schema: () => [
      moduleSoftware(site.url, path, entry.name, pack.name, content().seo.description),
      faqPage(`${site.url}${path}#faq`, content().faq),
    ],
  };
});


/** The Platform overview and the three package pages (SITE-PLAN.md sections 3.2 and 3.3). */
const platformRoutes: Route[] = [
  {
    path: '/platform',
    page: 'Platform',
    title: platformPage.seo.title,
    description: platformPage.seo.description,
    crumbs: [{ name: 'Platform', path: '/platform' }],
    inSitemap: true,
    priority: 0.9,
    schema: () => [faqPage(`${site.url}/platform#faq`, platformPage.faq)],
  },
  ...(['base', 'portal', 'premium'] as const).map((key): Route => {
    const pack = packs[key];
    const content = packageContent[key];
    return {
      path: pack.page,
      page: 'PackagePage',
      title: content.seo.title,
      description: content.seo.description,
      crumbs: [{ name: 'Platform', path: '/platform', fallback: '/#explore' }, { name: pack.name, path: pack.page }],
      inSitemap: true,
      priority: 0.9,
      schema: () => [faqPage(`${site.url}${pack.page}#faq`, content.faq)],
      // The hero's phone screen; the lead and behind screens and every card are lead screens (modules/leads.ts).
      content: [content.screens.phone],
    };
  }),
];

const erpConnectRoute: Route = {
  path: '/erp-connect',
  page: 'ErpConnect',
  title: erpConnect.seo.title,
  description: erpConnect.seo.description,
  crumbs: [{ name: 'ERP Connect', path: '/erp-connect' }],
  inSitemap: true,
  priority: 0.9,
  schema: () => [faqPage(`${site.url}/erp-connect#faq`, erpConnect.faq)],
};

const hubCrumb: Crumb = { name: industriesHub.crumb, path: '/industries' };

/** The industries hub and one page per industry with content in src/data/industries.ts (the template:
 *  src/pages/IndustryPage.tsx). Draft industry pages are noindex and out of the sitemap until launch. */
const industryRoutes: Route[] = [
  {
    path: '/industries',
    page: 'IndustriesHub',
    title: industriesHub.seo.title,
    description: industriesHub.seo.description,
    crumbs: [hubCrumb],
    inSitemap: true,
    priority: 0.9,
    schema: () => [faqPage(`${site.url}/industries#faq`, industriesHub.faq.items)],
  },
  ...industryContent.map((content): Route => {
    const industry = industries.list.find((item) => item.slug === content.slug)!;
    const path = `/industries/${industry.slug}`;
    return {
      path,
      page: 'IndustryPage',
      title: content.seo.title,
      description: content.seo.description,
      crumbs: [hubCrumb, { name: industry.name, path }],
      inSitemap: !content.draft,
      priority: 0.8,
      draft: content.draft,
      // A hero screen borrowed from a module page reads that module's alt text (industries-draft.ts, shot()).
      content: [content.screens.lead.screen, content.screens.phone?.screen]
        .map((screen) => screen?.split('/')[0] as ModuleSlug)
        .filter((slug) => moduleSlugs.includes(slug)),
      schema: () => [faqPage(`${site.url}${path}#faq`, content.faq)],
    };
  }),
];

/** The city index and one page per city in src/data/cities.ts (D3; the template: src/pages/CityPage.tsx). */
const cityCrumb: Crumb = { name: cityTemplate.crumb, path: cityTemplate.indexPath };
const cityRoutes: Route[] = [
  {
    path: cityTemplate.indexPath,
    page: 'CitiesIndex',
    title: citiesIndex.seo.title,
    description: citiesIndex.seo.description,
    crumbs: [cityCrumb],
    inSitemap: true,
    priority: 0.7,
    schema: () => [faqPage(`${site.url}${cityTemplate.indexPath}#faq`, citiesIndex.faq.items)],
  },
  ...cities.map((city): Route => {
    const path = cityPath(city);
    const state = states[city.state];
    return {
      path,
      page: 'CityPage',
      title: city.seo.title,
      description: city.seo.description,
      crumbs: [cityCrumb, { name: city.name, path }],
      inSitemap: true,
      priority: 0.6,
      schema: () => [
        {
          '@type': 'Service',
          '@id': `${site.url}${path}#service`,
          name: `MAVRO ERP software in ${city.name}`,
          serviceType: 'ERP software and implementation',
          provider: { '@id': `${site.url}/#organization` },
          isRelatedTo: { '@id': `${site.url}/#software` },
          areaServed: {
            '@type': 'City',
            name: city.name,
            ...(city.aka && { alternateName: city.aka }),
            containedInPlace: { '@type': 'State', name: state.name },
          },
        },
        // The one real office (DECISIONS.md, "D3"): only the head-office city carries the business's address.
        ...(city.presence === 'head-office'
          ? [
              {
                '@type': 'ProfessionalService',
                '@id': `${site.url}${path}#office`,
                name: `${site.company}, head office`,
                parentOrganization: { '@id': `${site.url}/#organization` },
                telephone: site.contactPhone.replace(/\s/g, ''),
                email: site.contactEmail,
                address: {
                  '@type': 'PostalAddress',
                  streetAddress: site.office.street,
                  addressLocality: site.office.city,
                  postalCode: site.office.postalCode,
                  addressRegion: site.office.region,
                  addressCountry: site.office.country,
                },
              },
            ]
          : []),
        faqPage(`${site.url}${path}#faq`, city.faq),
      ],
    };
  }),
];

/** The Gulf pages (D4): a page per country and per city in src/data/gcc.ts, each in its own locale. */
const gccRoutes: Route[] = gccCountries.flatMap((country) => {
  const countryPath = gccPath(country);
  const countryCrumb: Crumb = { name: country.name, path: countryPath };
  const service = (path: string, name: string, area: Record<string, unknown>) => ({
    '@type': 'Service',
    '@id': `${site.url}${path}#service`,
    name: `MAVRO ERP software in ${name}`,
    serviceType: 'ERP software and implementation',
    provider: { '@id': `${site.url}/#organization` },
    isRelatedTo: { '@id': `${site.url}/#software` },
    areaServed: area,
  });
  const countryArea = { '@type': 'Country', name: country.name };
  return [
    {
      path: countryPath,
      page: 'GccPage',
      title: country.seo.title,
      description: country.seo.description,
      crumbs: [countryCrumb],
      inSitemap: true,
      priority: 0.7,
      locale: country.locale,
      schema: () => [service(countryPath, country.name, countryArea), faqPage(`${site.url}${countryPath}#faq`, country.faq, country.locale.lang)],
    },
    ...country.cities.map((city): Route => {
      const path = gccPath(country, city);
      return {
        path,
        page: 'GccPage',
        title: city.seo.title,
        description: city.seo.description,
        crumbs: [countryCrumb, { name: city.name, path }],
        inSitemap: true,
        priority: 0.6,
        locale: country.locale,
        schema: () => [
          service(path, city.name, { '@type': 'City', name: city.name, containedInPlace: countryArea }),
          faqPage(`${site.url}${path}#faq`, city.faq, country.locale.lang),
        ],
      };
    }),
  ];
});

const trustRoutes: Route[] = [
  {
    path: '/implementation',
    page: 'Implementation',
    title: implementationPage.seo.title,
    description: implementationPage.seo.description,
    crumbs: [{ name: 'Implementation and support', path: '/implementation' }],
    inSitemap: true,
    priority: 0.8,
    schema: () => [faqPage(`${site.url}/implementation#faq`, implementationPage.faq)],
  },
  {
    path: '/security-and-compliance',
    page: 'Security',
    title: securityPage.seo.title,
    description: securityPage.seo.description,
    crumbs: [{ name: 'Security and compliance', path: '/security-and-compliance' }],
    inSitemap: true,
    priority: 0.8,
    schema: () => [faqPage(`${site.url}/security-and-compliance#faq`, securityPage.faq)],
  },
];

/*
 * Customers and Contact are live. Company, Privacy, Terms, the blog and careers wait for the user's content
 * (src/data/company.ts): each route is added only once its content exists, so links stay hidden until then.
 */
const companyRoutes: Route[] = [
  {
    path: '/customers',
    page: 'Customers',
    title: customersPage.seo.title,
    description: customersPage.seo.description,
    crumbs: [{ name: 'Customers', path: '/customers' }],
    inSitemap: true,
    priority: 0.7,
  },
  {
    path: '/contact',
    page: 'Contact',
    title: contactPage.seo.title,
    description: contactPage.seo.description,
    crumbs: [{ name: 'Contact', path: '/contact' }],
    inSitemap: true,
    priority: 0.7,
  },
  ...(
    [
      ['/company', 'About', companyText],
      ['/privacy', 'Privacy policy', privacyText],
      ['/terms', 'Terms of use', termsText],
    ] as const
  ).flatMap(([path, name, text]): Route[] =>
    text ? [{ path, page: 'TextPage', title: text.seo.title, description: text.seo.description, crumbs: [{ name, path }], inSitemap: true, priority: 0.3 }] : [],
  ),
  ...(postIndex.length
    ? [
        { path: '/blog', page: 'Blog', ...blogPage.seo, crumbs: [{ name: 'Blog', path: '/blog' }], inSitemap: true, priority: 0.5 },
        ...postIndex.map((meta): Route => {
          const path = postPath(meta);
          return {
            path,
            page: 'Blog',
            title: `${meta.title} | MAVRO`,
            description: meta.description,
            crumbs: [{ name: 'Blog', path: '/blog' }, { name: meta.title, path }],
            inSitemap: true,
            priority: 0.6,
            posts: [meta.slug],
            // The related module card reads the module's lead screen only (modules/leads.ts): no content to load.
            schema: () => [
              {
                '@type': 'Article',
                '@id': `${site.url}${path}#article`,
                headline: meta.title,
                description: meta.description,
                datePublished: meta.published,
                dateModified: meta.checked,
                inLanguage: site.locale.lang,
                mainEntityOfPage: `${site.url}${path}`,
                image: `${site.url}${site.shareImage.path}`,
                author: { '@id': `${site.url}/#organization` },
                publisher: { '@id': `${site.url}/#organization` },
                // The module the article supports (its own page carries the full node under the same @id).
                about: {
                  '@type': 'SoftwareApplication',
                  '@id': `${site.url}${modulePage(entryBySlug(meta.module))}#software`,
                  name: `MAVRO ${entryBySlug(meta.module).name}`,
                  url: `${site.url}${modulePage(entryBySlug(meta.module))}`,
                },
                citation: postFor(meta.slug).sources.map((source) => source.url),
              },
              ...(postFor(meta.slug).faq.length ? [faqPage(`${site.url}${path}#faq`, postFor(meta.slug).faq)] : []),
            ],
          };
        }),
      ]
    : []),
  ...(openings.length
    ? [{ path: '/careers', page: 'Careers', ...careersPage.seo, crumbs: [{ name: 'Careers', path: '/careers' }], inSitemap: true, priority: 0.4 }]
    : []),
];

const exploreRoute: Route = {
  path: '/explore',
  page: 'Explore',
  title: explorerPage.seo.title,
  description: explorerPage.seo.description,
  crumbs: [{ name: 'Explore the modules', path: '/explore' }],
  inSitemap: true,
  priority: 0.8,
};

const libraryRoute: Route = {
  path: '/_library',
  page: 'Library',
  title: 'Section library | MAVRO',
  description: 'Every shared block with sample data (development only).',
  crumbs: [{ name: 'Section library', path: '/_library' }],
  inSitemap: false,
};

const labRoute: Route = {
  path: '/_lab',
  page: 'Lab',
  title: 'Design lab | MAVRO',
  description: 'Candidate section designs (development only).',
  crumbs: [{ name: 'Design lab', path: '/_lab' }],
  inSitemap: false,
};

export const routes: Route[] = [
  home,
  ...platformRoutes,
  erpConnectRoute,
  ...industryRoutes,
  ...cityRoutes,
  ...gccRoutes,
  ...trustRoutes,
  ...companyRoutes,
  ...moduleRoutes,
  exploreRoute,
  // Dev only: the section library (src/library/). Absent from production builds, so never prerendered or served.
  ...(import.meta.env.DEV ? [libraryRoute, labRoute] : []),
  notFoundRoute,
];

setPaths(routes.map((route) => route.path));

/** The route for a browser path ('/x/', '/x/index.html' and '/x' are the same page); unknown paths get the 404. */
export function findRoute(pathname: string): Route {
  const path = pathname.replace(/\/index\.html$/, '/').replace(/\/+$/, '') || '/';
  return routes.find((route) => route.path === path) ?? notFoundRoute;
}

/** Loads a route's page module (its own chunk). */
export function loadPage(route: Pick<Route, 'page'>): Promise<{ Page: ComponentType }> {
  // The library's samples read Order to Cash's content when the module loads, so that content comes first.
  if (import.meta.env.DEV && route.page === 'Library') return loadContent(['order-to-cash']).then(() => import('./library/Library'));
  if (import.meta.env.DEV && route.page === 'Lab') return import('./lab/Lab');
  return loadPageModule(route.page);
}

/** What the browser needs of a route, written into each prerendered page (scripts/prerender.mjs) so the browser
 *  never imports this file: which page module, the breadcrumbs, the content to load first, and every page's path
 *  (src/links.ts: a link shows its page once that page exists). */
export interface ClientRoute {
  path: string;
  page: string;
  crumbs: Crumb[];
  content?: readonly ModuleSlug[];
  posts?: readonly string[];
  paths: string[];
}

export const clientRoute = (route: Route): ClientRoute => ({
  path: route.path,
  page: route.page,
  crumbs: route.crumbs,
  content: route.content,
  posts: route.posts,
  paths: routes.map((r) => r.path),
});
