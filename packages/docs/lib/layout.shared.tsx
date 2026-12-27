import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared"
import Image from "next/image"

import { LocaleSwitcher } from "@/src/components/LocaleSwitcher"

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

export function baseOptions(lang: "en" | "zh-CN" = "en"): BaseLayoutProps {
  const isZh = lang === "zh-CN"
  const prefix = isZh ? "/zh-CN" : ""
  return {
    nav: {
      title: (
        <>
          <Image src={`${basePath}/img/mapseek.png`} alt="Mapseek UI" width={24} height={24} />
          Mapseek UI
        </>
      ),
    },
    links: [
      { text: isZh ? "首页" : "Docs", url: prefix || "/", active: "url" },
      {
        text: isZh ? "指南" : "Guides",
        url: `${prefix}/getting-started/installation`,
        active: "nested-url",
      },
      { text: isZh ? "组件" : "Components", url: `${prefix}/components`, active: "nested-url" },
      { text: isZh ? "业务组件" : "Blocks", url: `${prefix}/blocks`, active: "nested-url" },
      { type: "custom", children: <LocaleSwitcher /> },
    ],
    githubUrl: "https://github.com/mapseekai/mapseek-ui",
  }
}
