/**
 * Worker entry point.
 *
 * The site itself is static — Cloudflare serves it straight from ./dist via the
 * ASSETS binding, so this script never runs for a normal page view. It exists
 * for one route: the inquiry form endpoint.
 */
import { handleLead, type Env } from './lead';

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === '/api/lead') {
      return handleLead(request, env);
    }

    // Everything else is the static site, including the 404 page.
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
