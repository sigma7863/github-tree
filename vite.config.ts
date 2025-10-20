import { defineConfig } from 'vite';
import solid from 'vite-plugin-solid';
import UnoCSS from 'unocss/vite';

export default defineConfig({
  plugins: [
    solid(),
    UnoCSS(),
  ],
  server: {
    port: 3000,
    open: false,
  },
  build: {
    target: 'esnext',
  },
});
