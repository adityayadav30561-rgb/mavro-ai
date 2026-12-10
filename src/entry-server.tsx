import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { Layout } from './Layout';
import { loadPage, type Route } from './routes';

export { loadAllContent } from './data/modules';
export { loadAllPosts } from './data/posts';
export { site } from './data/site';
export { renderHead } from './seo/head';
export { llmsTxt } from './seo/llms';
export { clientRoute, notFoundRoute, routes } from './routes';

/** Static HTML for one route, injected into its file by scripts/prerender.mjs. */
export async function render(route: Route) {
  const { Page } = await loadPage(route);
  return renderToString(
    <StrictMode>
      <Layout route={route}>
        <Page />
      </Layout>
    </StrictMode>,
  );
}
