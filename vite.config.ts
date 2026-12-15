/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  // Site em mirnamedeiros.github.io/Portfolio/ (sem domínio próprio)
  base: '/Portfolio/',
  plugins: [vue()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  // Pasta docs/ guarda a identidade e a pixel art compartilhada; o site importa de lá.
  server: { fs: { allow: ['.'] } },
  test: { environment: 'node', include: ['src/**/*.spec.ts'], pool: 'forks', poolOptions: { forks: { singleFork: true } } },
  ssgOptions: { script: 'async' },
});
