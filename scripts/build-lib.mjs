import { build } from 'esbuild'
import { copyFile } from 'node:fs/promises'

await Promise.all(['esm', 'cjs'].map(format => build({
  entryPoints: ['src/index.tsx'],
  bundle: true,
  format,
  platform: 'neutral',
  packages: 'external',
  treeShaking: true,
  target: 'es2020',
  jsx: 'automatic',
  banner: {js: '"use client";'},
  outfile: format === 'esm' ? 'dist/index.js' : 'dist/index.cjs',
})))
await copyFile('src/styles.css', 'dist/styles.css')
await copyFile('dist/index.d.ts', 'dist/index.d.cts')
