import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// base './' lets the build work on Vercel, Netlify and GitHub Pages sub-paths.
// target 'es2022' keeps modern syntax (destructuring) as-is, so esbuild does not need to
// down-level it. This fixes the "Transforming destructuring ... is not supported yet" build error.
export default defineConfig({ plugins: [react()], base: './', build: { target: 'es2022' } });

