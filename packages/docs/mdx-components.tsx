import defaultMdxComponents from "fumadocs-ui/mdx"
import type { MDXComponents } from "mdx/types"
import { DocsHome } from "./src/components/DocsHome"

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    DocsHome,
    ...components,
  } satisfies MDXComponents
}

export const useMDXComponents = getMDXComponents
