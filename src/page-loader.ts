import type { ComponentType } from 'react';

/*
 * Loads a page module (src/pages/<Name>.tsx, each its own chunk) by name. Kept apart from routes.ts, which reads
 * every page's content for titles, breadcrumbs and JSON-LD: the browser imports only this, so a page's script carries
 * only the content that page uses (entry-client.tsx reads its route from the HTML).
 */
type PageModule = { Page: ComponentType };
const pages = import.meta.glob<PageModule>('./pages/*.tsx');

export function loadPageModule(page: string): Promise<PageModule> {
  const load = pages[`./pages/${page}.tsx`];
  if (!load) throw new Error(`page-loader: no page module src/pages/${page}.tsx`);
  return load();
}
