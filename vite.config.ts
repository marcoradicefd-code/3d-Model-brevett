import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
//
// Code-splitting strategy: keep three / drei / postprocessing / r3f / react in
// separate, granularly cacheable chunks so a bump of one heavy dep (e.g. drei)
// does not invalidate the others (e.g. three, which changes rarely).
//
// On this Vite 8 / rolldown 1.0.2 stack the grouping API is
// `output.codeSplitting.groups` (the classic `manualChunks` callback and the
// older `advancedChunks` are both deprecated / ignored here). `priority`
// resolves which group claims a module when several `test`s match: three is
// given the highest priority so three-owned modules are pulled into their own
// chunk instead of being absorbed by a consumer (postprocessing / drei / r3f).
// `minShareCount: 1` + `minSize: 0` force every matched group to materialize
// even for shared modules. Slash-bounded regex tests avoid catching packages
// by substring.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // three is isolated into its own ~724kB chunk for granular, long-term
    // caching (three changes rarely). Raise the limit so this expected
    // single-library chunk does not produce a misleading "monolith" warning.
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        codeSplitting: {
          minSize: 0,
          minShareCount: 1,
          groups: [
            {
              name: 'three',
              test: /[\\/]node_modules[\\/]three[\\/]/,
              priority: 60,
              minSize: 0,
              minShareCount: 1,
            },
            {
              name: 'postprocessing',
              test: /[\\/]node_modules[\\/](@react-three[\\/]postprocessing|postprocessing)[\\/]/,
              priority: 50,
              minSize: 0,
              minShareCount: 1,
            },
            {
              name: 'drei',
              test: /[\\/]node_modules[\\/]@react-three[\\/]drei[\\/]/,
              priority: 40,
              minSize: 0,
              minShareCount: 1,
            },
            {
              name: 'r3f',
              test: /[\\/]node_modules[\\/]@react-three[\\/]fiber[\\/]/,
              priority: 30,
              minSize: 0,
              minShareCount: 1,
            },
            {
              name: 'react-vendor',
              test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              priority: 20,
              minSize: 0,
              minShareCount: 1,
            },
            {
              name: 'vendor',
              test: /[\\/]node_modules[\\/]/,
              priority: 0,
              minSize: 0,
              minShareCount: 1,
            },
          ],
        },
      },
    },
  },
})
