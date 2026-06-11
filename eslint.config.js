import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  // .skills-ext contiene repo esterni quarantinati (dati di riferimento,
  // non codice del progetto): non vanno lintati.
  globalIgnores(['dist', '.skills-ext']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
  {
    // Layer 3D (react-three-fiber): dentro useFrame si mutano per contratto
    // gli oggetti three.js (camera, controls.target, materiali) — è il pattern
    // canonico r3f in frameloop demand. La regola compiler-era "immutability"
    // non distingue questo caso e produce solo falsi positivi qui.
    files: ['src/components/Scene/**/*.tsx', 'src/components/Model/**/*.tsx'],
    rules: {
      'react-hooks/immutability': 'off',
    },
  },
])
