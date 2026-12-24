import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@registry/ui/sidebar"
import {
  IconBook,
  IconCommand,
  IconRobot,
  IconSettings,
  IconTerminal2,
  IconUser,
} from "@tabler/icons-react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    title: "可折叠侧边栏",
    teamName: "Acme Inc",
    teamPlan: "企业版",
    platform: "平台",
    playground: "演练场",
    models: "模型",
    docs: "文档",
    settings: "设置",
    content: "点击左上角按钮即可折叠或展开侧边栏。",
    userName: "shadcn",
  },
  en: {
    title: "Collapsible sidebar",
    teamName: "Acme Inc",
    teamPlan: "Enterprise",
    platform: "Platform",
    playground: "Playground",
    models: "Models",
    docs: "Documentation",
    settings: "Settings",
    content: "Use the trigger in the header to toggle the sidebar.",
    userName: "shadcn",
  },
} as const

export function SidebarOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]

  return (
    <section className="flex flex-col gap-3" data-demo="sidebar-overview">
      <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
        {demoLabels.title}
      </h4>
      <div className="relative h-72 overflow-hidden rounded-md border border-border">
        <SidebarProvider className="min-h-0">
          <Sidebar collapsible="icon" className="absolute inset-y-0">
            <SidebarHeader>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip={demoLabels.teamName}>
                    <IconCommand aria-hidden />
                    <span>{demoLabels.teamName}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>{demoLabels.platform}</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton isActive tooltip={demoLabels.playground}>
                        <IconTerminal2 aria-hidden />
                        <span>{demoLabels.playground}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton tooltip={demoLabels.models}>
                        <IconRobot aria-hidden />
                        <span>{demoLabels.models}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton tooltip={demoLabels.docs}>
                        <IconBook aria-hidden />
                        <span>{demoLabels.docs}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton tooltip={demoLabels.settings}>
                        <IconSettings aria-hidden />
                        <span>{demoLabels.settings}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
            <SidebarFooter>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip={demoLabels.userName}>
                    <IconUser aria-hidden />
                    <span>{demoLabels.userName}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarFooter>
          </Sidebar>
          <SidebarInset className="min-h-0">
            <div className="flex h-10 items-center gap-2 border-b border-border px-3">
              <SidebarTrigger />
              <span className="text-body-md-medium">{demoLabels.playground}</span>
            </div>
            <p className="p-4 text-body-md text-muted-foreground">{demoLabels.content}</p>
          </SidebarInset>
        </SidebarProvider>
      </div>
    </section>
  )
}
