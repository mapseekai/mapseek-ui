import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@registry/ui/navigation-menu"
import { Section } from "./ShowcaseSection"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    sectionTitle: "展开式导航菜单",
    workspace: "工作空间",
    recentMaps: "最近地图",
    sharedLayers: "共享图层",
  },
  en: {
    sectionTitle: "Disclosure navigation",
    workspace: "Workspace",
    recentMaps: "Recent maps",
    sharedLayers: "Shared layers",
  },
} as const

export function NavigationMenuOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <Section title={demoLabels.sectionTitle}>
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>{demoLabels.workspace}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid w-56 gap-1 p-1">
                <NavigationMenuLink href="#navigation-menu">
                  {demoLabels.recentMaps}
                </NavigationMenuLink>
                <NavigationMenuLink href="#navigation-menu">
                  {demoLabels.sharedLayers}
                </NavigationMenuLink>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </Section>
  )
}
