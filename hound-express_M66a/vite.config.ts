//import { defineConfig } from 'vite'
import { defineConfig } from "vitest/config";
import react from '@vitejs/plugin-react'


export default defineConfig({
  plugins: [react()],
  base: '/hound-express_M66a/',
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/setupTests.ts",
  },

})
