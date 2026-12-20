import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared"
import Image from "next/image"

import { LocaleSwitcher } from "@/src/components/LocaleSwitcher"

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

export function baseOptions(lang: "zh-CN" | "en" = "zh-CN"): BaseLayoutProps {
  const isEn = lang === "en"
  const prefix = isEn ? "/en" : ""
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
      { text: isEn ? "Docs" : "首页", url: prefix || "/", active: "url" },
      {
        text: isEn ? "Guides" : "指南",
        url: `${prefix}/getting-started/installation`,
        active: "nested-url",
      },
      { text: isEn ? "Components" : "组件", url: `${prefix}/components`, active: "nested-url" },
      { text: isEn ? "Blocks" : "业务组件", url: `${prefix}/blocks`, active: "nested-url" },
      { type: "custom", children: <LocaleSwitcher /> },
    ],
    githubUrl: "https://github.com/mapseekai/mapseek-ui",
  }
}
