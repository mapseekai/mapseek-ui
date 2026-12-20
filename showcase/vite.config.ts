import { fileURLToPath } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

const showcaseRoot = fileURLToPath(new URL(".", import.meta.url))
const repositoryRoot = fileURLToPath(new URL("../", import.meta.url))

export default defineConfig({
  root: showcaseRoot,
  // Keep lazy demo imports live when the fixture tests start their own Vite servers.
  cacheDir: process.env.VITEST
    ? undefined
    : fileURLToPath(new URL("../node_modules/.vite-showcase", import.meta.url)),
  base: process.env.VITE_BASE_PATH ?? "./",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      {
        find: /^\.\/code-block-shiki$/,
        replacement: fileURLToPath(new URL("./src/shiki.ts", import.meta.url)),
      },
      {
        find: "@/components/ui",
        replacement: fileURLToPath(new URL("../registry/ui", import.meta.url)),
      },
      {
        find: "@/components/blocks",
        replacement: fileURLToPath(new URL("../registry/blocks", import.meta.url)),
      },
      {
        find: "@/lib/utils",
        replacement: fileURLToPath(new URL("../registry/lib/utils.ts", import.meta.url)),
      },
      {
        find: "@/lib/mapseek-labels",
        replacement: fileURLToPath(new URL("../registry/lib/labels.ts", import.meta.url)),
      },
      {
        find: "@/lib/svg-data-uri",
        replacement: fileURLToPath(new URL("../registry/lib/svg-data-uri.ts", import.meta.url)),
      },
      { find: "@", replacement: repositoryRoot },
      { find: "@registry", replacement: fileURLToPath(new URL("../registry", import.meta.url)) },
    ],
  },
  server: {
    port: 5173,
  },
  build: {
    outDir: process.env.VITE_OUT_DIR
      ? fileURLToPath(new URL(`../${process.env.VITE_OUT_DIR}`, import.meta.url))
      : `${repositoryRoot}packages/docs/out/showcase`,
    emptyOutDir: true,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: "codemirror-view", test: /node_modules[\\/]@codemirror[\\/]view[\\/]/ },
            { name: "parse5", test: /node_modules[\\/]parse5[\\/]/ },
          ],
        },
      },
    },
  },
})
