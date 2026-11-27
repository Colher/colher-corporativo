import { RenderMode, ServerRoute } from '@angular/ssr';
import { PORTFOLIO } from './data/portfolio';

/**
 * Todo el sitio se prerenderiza a HTML estático al compilar (outputMode: static).
 * Cada marca del portafolio genera su propia página /marcas/<slug>.
 */
export const serverRoutes: ServerRoute[] = [
  {
    path: 'marcas/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => PORTFOLIO.map((b) => ({ slug: b.slug })),
  },
  { path: '**', renderMode: RenderMode.Prerender },
];
