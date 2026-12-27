import { defineI18n } from "fumadocs-core/i18n"

export const i18n = defineI18n({
  defaultLanguage: "en",
  languages: ["en", "zh-CN"],
  hideLocale: "default-locale",
})

export type Locale = "en" | "zh-CN"

/** Resolve locale + page slug from the [[...slug]] route segments. */
export function resolveRoute(segments: readonly string[] | undefined): {
  lang: Locale
  slug: string[] | undefined
} {
  if (segments && segments[0] === "zh-CN") {
    const rest = segments.slice(1)
    return { lang: "zh-CN", slug: rest.length > 0 ? rest : undefined }
  }
  const slug = segments && segments.length > 0 ? [...segments] : undefined
  return { lang: "en", slug }
}
