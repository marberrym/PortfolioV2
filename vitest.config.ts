import { getViteConfig } from 'astro/config';
import { defineConfig } from 'vitest/config';

const astroConfig = getViteConfig({});

export default defineConfig(async (env) => ({
  ...(await astroConfig(env)),
  test: {
    include: ['tests/**/*.test.ts'],
  },
}));
