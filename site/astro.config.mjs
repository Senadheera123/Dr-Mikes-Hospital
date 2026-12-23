import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const useFixtures = process.env.NAWINNA_FIXTURES === '1';

export default defineConfig({
  output: 'static',
  outDir: useFixtures ? './dist-fixtures' : './dist',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  vite: {
    plugins: [tailwindcss()],
    define: {
      'import.meta.env.NAWINNA_FIXTURES': JSON.stringify(useFixtures ? '1' : '0'),
    },
  },
});
