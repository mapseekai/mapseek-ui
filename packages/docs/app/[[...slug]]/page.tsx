import { DocsBody, DocsDescription, DocsPage, DocsTitle } from "fumadocs-ui/page"
import { notFound } from "next/navigation"

import { ComponentApi } from "@/components/ComponentApi"
import { RegistryDependencies } from "@/components/RegistryItem"
import { i18n, resolveRoute } from "@/lib/i18n"
import { source } from "@/lib/source"
import { getMDXComponents } from "@/mdx-components"

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug: segments } = await params
  const { lang, slug } = resolveRoute(segments)
  const page = source.getPage(slug, lang)
  if (!page) notFound()
  const MDX = page.data.body
  const pathSegments = slug ?? []
  const isHomeOrIndex =
    pathSegments.length === 0 ||
    (pathSegments.length === 1 &&
      (pathSegments[0] === "components" || pathSegments[0] === "blocks"))
  const isShowcaseDetail =
    pathSegments.length > 1 && (pathSegments[0] === "components" || pathSegments[0] === "blocks")
  const showcaseRegistryName =
    isShowcaseDetail && pathSegments[1] && pathSegments[1] !== "_smoke"
      ? pathSegments[1]
      : undefined
  const isWide = isHomeOrIndex || isShowcaseDetail
  const pageClassName = isHomeOrIndex
    ? "max-w-[1320px]"
    : isShowcaseDetail
      ? "max-w-[1200px]"
      : "max-w-[1040px]"
  const apiHeading = lang === "en" ? "API Reference" : "API 参数"
  const depsHeading = lang === "en" ? "Dependencies" : "依赖"
  const toc = showcaseRegistryName
    ? [
        ...page.data.toc,
        { title: apiHeading, url: "#component-api-heading", depth: 2 },
        { title: depsHeading, url: "#registry-dependencies-heading", depth: 2 },
      ]
    : page.data.toc
  return (
    <DocsPage
      toc={toc}
      full={isWide}
      tableOfContentPopover={{ enabled: !isHomeOrIndex }}
      className={pageClassName}
    >
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody className="max-w-none">
        <MDX components={getMDXComponents()} />
        {showcaseRegistryName ? (
          <>
            <ComponentApi registryName={showcaseRegistryName} locale={lang} />
            <section className="mt-10" aria-labelledby="registry-dependencies-heading">
              <h2 id="registry-dependencies-heading">{depsHeading}</h2>
              <RegistryDependencies registryName={showcaseRegistryName} />
            </section>
          </>
        ) : null}
      </DocsBody>
    </DocsPage>
  )
}

export function generateStaticParams() {
  const params: { slug?: string[] }[] = []
  for (const lang of i18n.languages) {
    for (const page of source.getPages(lang)) {
      const slug = page.slugs.length > 0 ? [...page.slugs] : []
      params.push(lang === "zh-CN" ? { slug: ["zh-CN", ...slug] } : { slug })
    }
  }
  return params
}
