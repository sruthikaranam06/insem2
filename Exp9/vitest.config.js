import { defineConfig } from 'vitest/config'

// Vitest config: enable globals and run in jsdom so React Testing Library works.
export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
    // Only include the corrected tests folder to avoid malformed test files elsewhere
    include: ['src/tests_run/**/*.test.{js,jsx}'],
  },
})
