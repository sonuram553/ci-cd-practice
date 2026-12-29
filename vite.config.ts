import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: '/ci-cd-practice/',
  test: { include: ['src/**/*.test.ts'] },
});
