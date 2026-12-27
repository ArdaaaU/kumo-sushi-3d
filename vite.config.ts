import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/kumo-sushi-3d/',
  plugins: [react()],
  server: {
    host: true,
    port: 5173
  }
});
