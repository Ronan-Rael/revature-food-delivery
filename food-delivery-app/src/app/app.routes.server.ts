import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // The login token is in localStorage, which only the browser has, so render protected routes there
  {
    path: 'cart',
    renderMode: RenderMode.Client
  },
  {
    path: 'checkout',
    renderMode: RenderMode.Client
  },
  // Routes with parameters can't be prerendered without listing every id, so render them per request
  {
    path: 'restaurants/:restaurantId',
    renderMode: RenderMode.Server
  },
  {
    path: 'dishes/:dishId',
    renderMode: RenderMode.Server
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
