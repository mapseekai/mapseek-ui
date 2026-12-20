import { createBundledHighlighter, createSingletonShorthands } from "shiki/core"
import { createJavaScriptRegexEngine } from "shiki/engine/javascript"

export const bundledLanguages = {
  json: () => import("shiki/langs/json.mjs"),
  tsx: () => import("shiki/langs/tsx.mjs"),
}

const createHighlighter = createBundledHighlighter({
  langs: bundledLanguages,
  themes: {
    "github-dark": () => import("shiki/themes/github-dark.mjs"),
    "github-light": () => import("shiki/themes/github-light.mjs"),
  },
  engine: createJavaScriptRegexEngine,
})

export const { codeToHtml, codeToTokens } = createSingletonShorthands(createHighlighter)
