"use client"

import { Button } from "@registry/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@registry/ui/dropdown-menu"
import { usePathname } from "next/navigation"

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

function normalize(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) return pathname.slice(0, -1)
  return pathname
}

export function LocaleSwitcher() {
  const pathname = normalize(usePathname() ?? "/")
  const isChinese = pathname === "/zh-CN" || pathname.startsWith("/zh-CN/")
  const enPath = isChinese ? pathname.replace(/^\/zh-CN/, "") || "/" : pathname
  const zhPath = isChinese ? pathname : `/zh-CN${pathname === "/" ? "" : pathname}`

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="sm" tone="muted" />}>
        {isChinese ? "简体中文" : "English"}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-28">
        {isChinese ? (
          <DropdownMenuItem render={<a href={`${basePath}${enPath}`} />}>English</DropdownMenuItem>
        ) : (
          <DropdownMenuItem render={<a href={`${basePath}${zhPath}`} />}>简体中文</DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
