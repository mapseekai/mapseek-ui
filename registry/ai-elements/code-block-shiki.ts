import type { CodeToTokensOptions } from "shiki/core"
import { type BundledLanguage, bundledLanguages } from "shiki/langs"

export { bundledLanguages }

const themes = {
  "github-light": () => import("shiki/themes/github-light.mjs"),
  "github-dark": () => import("shiki/themes/github-dark.mjs"),
}

let tokenizer: ReturnType<typeof createTokenizer> | undefined

async function createTokenizer() {
  const [
    { createBundledHighlighter, createSingletonShorthands, guessEmbeddedLanguages },
    { createOnigurumaEngine },
    wasm,
  ] = await Promise.all([
    import("shiki/core"),
    import("shiki/engine/oniguruma"),
    import("shiki/wasm"),
  ])

  // Retry once before Oniguruma caches a rejected initialization promise.
  const engine = await createOnigurumaEngine({
    instantiator: (imports) => wasm.default(imports).catch(() => wasm.default(imports)),
  })
  const createHighlighter = createBundledHighlighter({
    langs: bundledLanguages,
    themes,
    engine: () => engine,
  })
  const highlighter = createSingletonShorthands(createHighlighter, { guessEmbeddedLanguages })
  await highlighter.getSingletonHighlighter()
  return highlighter.codeToTokens
}

export async function codeToTokens(
  code: string,
  options: CodeToTokensOptions<BundledLanguage, keyof typeof themes>,
) {
  tokenizer ??= createTokenizer().catch((error: unknown) => {
    tokenizer = undefined
    throw error
  })
  const tokenize = await tokenizer
  return tokenize(code, options)
}
