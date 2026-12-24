import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@registry/ui/navigation-menu"
import { IconAlertCircle, IconCircleCheck, IconCircleDashed } from "@tabler/icons-react"
import type * as React from "react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    gettingStarted: "快速开始",
    introTitle: "简介",
    introDesc: "基于 Tailwind CSS 构建的可复用组件集合。",
    installTitle: "安装",
    installDesc: "了解如何安装依赖并组织项目结构。",
    typographyTitle: "排版",
    typographyDesc: "标题、段落、列表等常用文本样式。",
    components: "组件",
    withIcon: "带图标",
    backlog: "待办",
    todo: "进行中",
    done: "已完成",
    docs: "文档",
    items: [
      {
        title: "警告对话框",
        href: "#alert-dialog",
        description: "中断用户操作并要求确认的重要模态对话框。",
      },
      {
        title: "悬停卡片",
        href: "#hover-card",
        description: "供用户快速预览链接背后的内容。",
      },
      {
        title: "进度条",
        href: "#progress",
        description: "展示任务的完成进度指示。",
      },
      {
        title: "滚动区域",
        href: "#scroll-area",
        description: "在视觉或语义上分隔可滚动内容。",
      },
      {
        title: "选项卡",
        href: "#tabs",
        description: "分层展示并一次只显示一个内容面板。",
      },
      {
        title: "文字提示",
        href: "#tooltip",
        description: "悬停或聚焦时显示的简短说明弹出层。",
      },
    ],
  },
  en: {
    gettingStarted: "Getting started",
    introTitle: "Introduction",
    introDesc: "Re-usable components built with Tailwind CSS.",
    installTitle: "Installation",
    installDesc: "How to install dependencies and structure your app.",
    typographyTitle: "Typography",
    typographyDesc: "Styles for headings, paragraphs, lists...etc",
    components: "Components",
    withIcon: "With Icon",
    backlog: "Backlog",
    todo: "To Do",
    done: "Done",
    docs: "Docs",
    items: [
      {
        title: "Alert Dialog",
        href: "#alert-dialog",
        description:
          "A modal dialog that interrupts the user with important content and expects a response.",
      },
      {
        title: "Hover Card",
        href: "#hover-card",
        description: "For sighted users to preview content available behind a link.",
      },
      {
        title: "Progress",
        href: "#progress",
        description: "Displays an indicator showing the completion progress of a task.",
      },
      {
        title: "Scroll-area",
        href: "#scroll-area",
        description: "Visually or semantically separates content.",
      },
      {
        title: "Tabs",
        href: "#tabs",
        description:
          "A set of layered sections of content—known as tab panels—that are displayed one at a time.",
      },
      {
        title: "Tooltip",
        href: "#tooltip",
        description:
          "A popup that displays information related to an element when focused or hovered.",
      },
    ],
  },
} as const

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink render={<a href={href} />}>
        <div className="flex flex-col gap-1 text-sm">
          <div className="leading-none font-medium">{title}</div>
          <div className="line-clamp-2 text-muted-foreground">{children}</div>
        </div>
      </NavigationMenuLink>
    </li>
  )
}

export function NavigationMenuOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>{demoLabels.gettingStarted}</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="w-80">
              <ListItem href="#docs" title={demoLabels.introTitle}>
                {demoLabels.introDesc}
              </ListItem>
              <ListItem href="#install" title={demoLabels.installTitle}>
                {demoLabels.installDesc}
              </ListItem>
              <ListItem href="#typography" title={demoLabels.typographyTitle}>
                {demoLabels.typographyDesc}
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem className="hidden md:flex">
          <NavigationMenuTrigger>{demoLabels.components}</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-100 gap-2 md:w-125 md:grid-cols-2 lg:w-150">
              {demoLabels.items.map((item) => (
                <ListItem key={item.title} title={item.title} href={item.href}>
                  {item.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>{demoLabels.withIcon}</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-48">
              <li className="flex flex-col gap-1">
                <NavigationMenuLink render={<a href="#backlog" />}>
                  <span className="flex flex-row items-center gap-2">
                    <IconAlertCircle aria-hidden />
                    {demoLabels.backlog}
                  </span>
                </NavigationMenuLink>
                <NavigationMenuLink render={<a href="#todo" />}>
                  <span className="flex flex-row items-center gap-2">
                    <IconCircleDashed aria-hidden />
                    {demoLabels.todo}
                  </span>
                </NavigationMenuLink>
                <NavigationMenuLink render={<a href="#done" />}>
                  <span className="flex flex-row items-center gap-2">
                    <IconCircleCheck aria-hidden />
                    {demoLabels.done}
                  </span>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink render={<a href="#docs" />}>{demoLabels.docs}</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
