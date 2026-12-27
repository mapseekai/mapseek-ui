import { join } from "node:path"
import { pathToFileURL } from "node:url"
import { collectDocs, type ParsedDoc } from "./docs-check-utils"
import type { ValidationIssue } from "./registry-model"

export type LocalizedDocs = {
  readonly zh: ReadonlyMap<string, ParsedDoc>
  readonly en: ReadonlyMap<string, ParsedDoc>
}

const parityFields = ["registryName", "category", "stability", "showcase"] as const

function sameValue(left: unknown, right: unknown): boolean {
  if (Array.isArray(left) && Array.isArray(right))
    return left.length === right.length && left.every((value, index) => value === right[index])
  return left === right
}

export async function collectLocalizedDocs(root: string): Promise<LocalizedDocs> {
  const contentRoot = join(root, "content/docs")
  return {
    en: await collectDocs(contentRoot, "en"),
    zh: await collectDocs(contentRoot, "zh"),
  }
}

export function validateDocParity(
  en: ReadonlyMap<string, ParsedDoc>,
  zh: ReadonlyMap<string, ParsedDoc>,
): readonly ValidationIssue[] {
  const issues: ValidationIssue[] = []
  for (const [id, enDoc] of en) {
    const zhDoc = zh.get(id)
    if (!zhDoc) {
      issues.push({ code: "missing-locale", item: id, detail: "zh" })
      continue
    }
    for (const field of parityFields) {
      if (!sameValue(enDoc.metadata[field], zhDoc.metadata[field]))
        issues.push({ code: "metadata-mismatch", item: id, detail: field })
    }
  }
  for (const id of zh.keys()) {
    if (!en.has(id)) issues.push({ code: "missing-locale", item: id, detail: "en" })
  }
  return issues
}

async function main(): Promise<void> {
  const root = process.argv[2] ?? join(process.cwd(), "packages/docs")
  const { en, zh } = await collectLocalizedDocs(root)
  const issues = validateDocParity(en, zh)
  for (const issue of issues) console.log(JSON.stringify(issue))
  if (issues.length > 0) process.exitCode = 1
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) await main()
