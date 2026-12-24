import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@registry/ui/breadcrumb"
import { Button } from "@registry/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@registry/ui/dropdown-menu"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    home: "首页",
    toggleMenu: "展开菜单",
    documentation: "文档",
    themes: "主题",
    components: "组件",
    breadcrumb: "面包屑",
  },
  en: {
    home: "Home",
    toggleMenu: "Toggle menu",
    documentation: "Documentation",
    themes: "Themes",
    components: "Components",
    breadcrumb: "Breadcrumb",
  },
} as const

export function BreadcrumbOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink render={<a href="#home" />}>{demoLabels.home}</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button size="icon-sm" variant="ghost" aria-label={demoLabels.toggleMenu} />}
            >
              <BreadcrumbEllipsis />
              <span className="sr-only">{demoLabels.toggleMenu}</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuGroup>
                <DropdownMenuItem>{demoLabels.documentation}</DropdownMenuItem>
                <DropdownMenuItem>{demoLabels.themes}</DropdownMenuItem>
                <DropdownMenuItem>GitHub</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink render={<a href="#components" />}>{demoLabels.components}</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>{demoLabels.breadcrumb}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
