import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const katamerosProxy = {
  '/api/katameros': {
    target: 'https://api.katameros.app',
    changeOrigin: true,
    rewrite: (p: string) => p.replace('/api/katameros/', '/readings/gregorian/') + '?languageId=3&bibleId=11',
  },
};

export default defineConfig({
  plugins: [react()],
  server: { proxy: katamerosProxy },
  preview: { proxy: katamerosProxy },
  build: { outDir: 'dist', sourcemap: true },
  test: { environment: 'node', include: ['tests/**/*.test.ts'] },
});
