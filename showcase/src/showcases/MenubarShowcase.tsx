import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@registry/ui/menubar"
import { Section } from "./ShowcaseSection"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    sectionTitle: "桌面菜单栏",
    file: "文件",
    newLayer: "新建图层",
    importData: "导入数据",
    closeProject: "关闭工程",
    view: "视图",
    toggleGrid: "切换网格",
  },
  en: {
    sectionTitle: "Desktop menu",
    file: "File",
    newLayer: "New layer",
    importData: "Import data",
    closeProject: "Close project",
    view: "View",
    toggleGrid: "Toggle grid",
  },
} as const

export function MenubarOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <Section title={demoLabels.sectionTitle}>
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>{demoLabels.file}</MenubarTrigger>
          <MenubarContent data-demo="menubar-file-content">
            <MenubarItem>
              {demoLabels.newLayer} <MenubarShortcut>⌘N</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>{demoLabels.importData}</MenubarItem>
            <MenubarSeparator />
            <MenubarItem>{demoLabels.closeProject}</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>{demoLabels.view}</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>{demoLabels.toggleGrid}</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </Section>
  )
}
