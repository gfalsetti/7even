import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Trocar quando tiver domínio próprio (usado na imagem de preview do link)
  site: 'https://7even.gi-falsetti.workers.dev',
  vite: { plugins: [tailwindcss()] },
});
