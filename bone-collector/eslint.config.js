import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import globals from 'globals'

export default tseslint.config(
  // Fichiers ignorés
  {
    ignores: [
      'dist/**',
      'node_modules/**',
      'eslint.config.js',
      '*.config.ts',
      'vitest.config.ts',
    ],
  },

  // Base recommandée JS + TS (sans type-checking pour rester léger)
  js.configs.recommended,
  ...tseslint.configs.recommended,

  // Bloc global pour tous les fichiers TS du projet
  {
    files: ['**/*.ts'],
    languageOptions: {
      globals: {
        ...globals.browser,
      },
    },
    rules: {
      // Interdit Math.random et Date.now partout (levé fichier par fichier ci-dessous)
      'no-restricted-properties': [
        'error',
        {
          object: 'Math',
          property: 'random',
          message: 'RNG uniquement via core/rng.ts',
        },
        {
          object: 'Date',
          property: 'now',
          message: 'Temps uniquement via core/clock.ts',
        },
      ],
      // Interdit localStorage partout (levé dans core/save.ts ci-dessous)
      'no-restricted-globals': [
        'error',
        {
          name: 'localStorage',
          message: 'localStorage uniquement via core/save.ts',
        },
      ],
    },
  },

  // Override : core/ et data/ ne peuvent pas importer phaser
  {
    files: ['src/core/**/*.ts', 'src/data/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['phaser', 'phaser/*'],
              message: 'core/ et data/ ne doivent pas dépendre de phaser',
            },
          ],
        },
      ],
    },
  },

  // Override : rng.ts est autorisé à utiliser Math.random
  {
    files: ['src/core/rng.ts'],
    rules: {
      'no-restricted-properties': 'off',
    },
  },

  // Override : clock.ts est autorisé à utiliser Date.now
  {
    files: ['src/core/clock.ts'],
    rules: {
      'no-restricted-properties': 'off',
    },
  },

  // Override : save.ts est autorisé à utiliser localStorage
  {
    files: ['src/core/save.ts'],
    rules: {
      'no-restricted-globals': 'off',
    },
  },

  // Override : tests/save.test.ts est autorisé à mocker localStorage (globalThis.localStorage)
  {
    files: ['tests/save.test.ts'],
    rules: {
      'no-restricted-globals': 'off',
    },
  },
)
