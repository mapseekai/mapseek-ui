import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@registry/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@registry/ui/tabs"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    overview: "概览",
    overviewDesc: "查看关键指标和近期项目活动，跟踪所有进行中项目的进度。",
    overviewBody: "你当前有 12 个活跃项目和 3 项待处理的任务。",
    analytics: "分析",
    analyticsDesc: "跟踪性能指标和用户参与度，监测趋势变化。",
    analyticsBody: "页面浏览量较上月增长 25%。",
    reports: "报告",
    reportsDesc: "生成并下载项目详细报告，导出 PDF 或 CSV。",
    reportsBody: "你有 5 份可随时导出的报告。",
    settings: "设置",
    settingsDesc: "管理你的项目偏好和账户配置。",
    settingsBody: "在此配置通知、安全与外观选项。",
  },
  en: {
    overview: "Overview",
    overviewDesc:
      "View your key metrics and recent project activity. Track progress across all your active projects.",
    overviewBody: "You have 12 active projects and 3 pending tasks.",
    analytics: "Analytics",
    analyticsDesc: "Track performance and user engagement metrics. Monitor trends over time.",
    analyticsBody: "Page views are up 25% compared to last month.",
    reports: "Reports",
    reportsDesc: "Generate and download detailed reports. Export data in multiple formats.",
    reportsBody: "You have 5 reports ready to export.",
    settings: "Settings",
    settingsDesc: "Manage your project preferences and account configuration.",
    settingsBody: "Configure notifications, security, and appearance here.",
  },
} as const

export function TabsOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]

  return (
    <Tabs defaultValue="overview" className="w-full max-w-md">
      <TabsList className="max-w-full overflow-x-auto">
        <TabsTrigger value="overview">{demoLabels.overview}</TabsTrigger>
        <TabsTrigger value="analytics">{demoLabels.analytics}</TabsTrigger>
        <TabsTrigger value="reports">{demoLabels.reports}</TabsTrigger>
        <TabsTrigger value="settings">{demoLabels.settings}</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <Card>
          <CardHeader>
            <CardTitle>{demoLabels.overview}</CardTitle>
            <CardDescription>{demoLabels.overviewDesc}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-body-sm text-muted-foreground">{demoLabels.overviewBody}</p>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="analytics">
        <Card>
          <CardHeader>
            <CardTitle>{demoLabels.analytics}</CardTitle>
            <CardDescription>{demoLabels.analyticsDesc}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-body-sm text-muted-foreground">{demoLabels.analyticsBody}</p>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="reports">
        <Card>
          <CardHeader>
            <CardTitle>{demoLabels.reports}</CardTitle>
            <CardDescription>{demoLabels.reportsDesc}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-body-sm text-muted-foreground">{demoLabels.reportsBody}</p>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="settings">
        <Card>
          <CardHeader>
            <CardTitle>{demoLabels.settings}</CardTitle>
            <CardDescription>{demoLabels.settingsDesc}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-body-sm text-muted-foreground">{demoLabels.settingsBody}</p>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
