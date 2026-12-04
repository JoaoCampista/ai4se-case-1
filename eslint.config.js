// Lint e fronteiras do monorepo (DS-00). As regras de fronteira são a cobrança executável:
// o front não importa o servidor, o servidor não importa o front, e o contrato não importa ninguém.
import js from '@eslint/js';
import tseslint from 'typescript-eslint';

const restrict = (patterns, message) => ({
  'no-restricted-imports': ['error', { patterns: [{ group: patterns, message }] }],
});

export default tseslint.config(
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/coverage/**',
      'scripts/**',
      '.claude/**',
      '.sdd/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    // Parâmetro exigido pela assinatura e não usado leva "_" na frente (o tratador de erro do Express tem quatro).
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
    },
  },
  {
    files: ['**/*.test.{ts,tsx}'],
    rules: {
      'no-restricted-globals': [
        'error',
        { name: 'fetch', message: 'DS-06 R2: teste não usa a rede; injete o cliente HTTP.' },
      ],
    },
  },
  {
    files: ['apps/web/**/*.{ts,tsx}'],
    rules: restrict(
      ['@case/api', '@case/api/*', '**/apps/api/**', '**/api/src/**', 'express', 'node:*'],
      'DS-00 R1: o front fala com o servidor só pelo contrato (@case/contract) e por HTTP.',
    ),
  },
  {
    files: ['apps/api/**/*.ts'],
    rules: restrict(
      [
        '@case/web',
        '@case/web/*',
        '**/apps/web/**',
        '**/web/src/**',
        'react',
        'react-dom',
        'react/*',
      ],
      'DS-00 R2: o servidor não importa o front nem React.',
    ),
  },
  {
    files: ['packages/contract/**/*.ts'],
    rules: restrict(
      ['@case/*', '**/apps/**', 'express', 'react', 'react-dom', 'node:*'],
      'DS-00 R3: o contrato não depende de front, servidor nem runtime.',
    ),
  },
);
