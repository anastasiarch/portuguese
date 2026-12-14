import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// Relative base lets the build work under any GitHub Pages repo path.
export default defineConfig({
  base: './',
  plugins: [react()],
  test: { environment: 'node' },
})
