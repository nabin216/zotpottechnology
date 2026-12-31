import { categories, movedServices } from './services.js'

// Every public page. Used for the sitemap and for build-time prerendering.
export const routes = [
  '/',
  '/services',
  ...categories.map(c => `/services/${c.id}`),
  '/workflows',
  '/integrations',
  '/security',
  '/pricing',
  '/business-automation',
  '/about',
  '/contact',
  '/terms',
  '/privacy',
]

// Old addresses that now point somewhere else. Not in the sitemap.
export const redirects = Object.fromEntries(
  Object.entries(movedServices).map(([id, to]) => [`/services/${id}`, to]),
)
