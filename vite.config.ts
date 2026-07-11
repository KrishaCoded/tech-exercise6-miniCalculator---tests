import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { defineConfig as defineVitestConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // @ts-ignore - explicitly tells TypeScript to be quiet here
  test: {
    //tell Vitest to only execute util spec file
    include: ['tests/calcUtils.spec.ts'],
    globals: true,
  },
})
