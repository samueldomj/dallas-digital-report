import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// El build genera un solo dist/index.html que se puede compartir tal cual.
export default defineConfig({ plugins: [react(), tailwind(), viteSingleFile()], base: './' });
