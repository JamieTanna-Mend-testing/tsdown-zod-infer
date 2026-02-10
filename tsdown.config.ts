import { defineConfig } from 'tsdown'

export default defineConfig({
  format: 'esm',
  outDir: 'dist',
  unbundle: true,
  dts: true,
  sourcemap: true,
  platform: 'node',
  fixedExtension: false,
  external: /^(?![./]|src\/)/,
})
