import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/manrope/index.css';
import './styles/tokens.css';
import './styles/base.css';
import { Layout } from './Layout';
import { loadContent } from './data/modules';
import { loadPosts } from './data/posts';
import { setPaths } from './links';
import { loadPageModule } from './page-loader';
import type { ClientRoute } from './routes';

const root = document.getElementById('root')!;

/*
 * The route: a prerendered page carries it as JSON (scripts/prerender.mjs), so the browser never imports routes.ts
 * and with it every page's content. The dev server has no prerender and reads the route table itself.
 */
async function currentRoute(): Promise<ClientRoute & { title?: string }> {
  const data = document.getElementById('route-data');
  if (data) return JSON.parse(data.textContent ?? '{}') as ClientRoute;
  const { clientRoute, findRoute } = await import('./routes');
  const route = findRoute(window.location.pathname);
  return { ...clientRoute(route), title: route.title };
}

// Each page is its own chunk, and so is each module's content; the prerendered HTML preloads both, so neither waits on
// the network. The page renders only once the modules it reads (route.content) are loaded.
currentRoute().then(async (route) => {
  setPaths(route.paths);
  // The dev-only library and lab load their own way (routes.ts).
  const load =
    import.meta.env.DEV && (route.page === 'Library' || route.page === 'Lab')
      ? import('./routes').then(({ loadPage }) => loadPage(route))
      : loadPageModule(route.page);
  const [{ Page }] = await Promise.all([load, loadContent(route.content), loadPosts(route.posts)]);
  const app = (
    <StrictMode>
      <Layout route={route}>
        <Page />
      </Layout>
    </StrictMode>
  );

  // The production build is prerendered, so hydrate it. The dev server ships an empty root and the homepage's head,
  // so it renders and sets the page title itself.
  if (root.firstElementChild) hydrateRoot(root, app);
  else {
    if (route.title) document.title = route.title;
    createRoot(root).render(app);
  }
});
