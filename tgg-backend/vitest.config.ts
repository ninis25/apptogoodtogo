import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    setupFiles: [],
    // bcrypt is a native module and all tests share one SQLite file
    pool: 'forks',
    fileParallelism: false,
  },
});





