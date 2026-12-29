import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';

// Every page is prerendered to a static file (adapters/vercel-edge/vite.config.ts),
// and Vercel answers 405 to a POST on a static file, so a routeAction$ never runs.
test('prerendered pages do not use routeAction$', () => {
  const pages = readdirSync('src/routes', { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith('.tsx'))
    .map((file) => join('src/routes', file));
  expect(pages).toContain(join('src/routes', 'contact', 'index.tsx'));
  expect(pages.filter((file) => readFileSync(file, 'utf8').includes('routeAction$'))).toEqual([]);
});
