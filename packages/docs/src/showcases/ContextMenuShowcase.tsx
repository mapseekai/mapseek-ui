import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@registry/ui/context-menu"
import { useState } from "react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    rightClick: "在此处右键点击",
    longPress: "在此处长按",
    back: "后退",
    forward: "前进",
    reload: "重新加载",
    moreTools: "更多工具",
    savePage: "保存页面...",
    createShortcut: "创建快捷方式...",
    nameWindow: "命名窗口...",
    devTools: "开发者工具",
    delete: "删除",
    showBookmarks: "显示书签栏",
    showFullUrls: "显示完整网址",
    people: "成员",
    status: (bookmarks: boolean, person: string) =>
      `书签栏：${bookmarks ? "显示" : "隐藏"} · 成员：${person}`,
  },
  en: {
    rightClick: "Right click here",
    longPress: "Long press here",
    back: "Back",
    forward: "Forward",
    reload: "Reload",
    moreTools: "More Tools",
    savePage: "Save Page...",
    createShortcut: "Create Shortcut...",
    nameWindow: "Name Window...",
    devTools: "Developer Tools",
    delete: "Delete",
    showBookmarks: "Show Bookmarks",
    showFullUrls: "Show Full URLs",
    people: "People",
    status: (bookmarks: boolean, person: string) =>
      `Bookmarks: ${bookmarks ? "On" : "Off"} · Person: ${person}`,
  },
} as const

export function ContextMenuOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const [showBookmarks, setShowBookmarks] = useState(true)
  const [showFullUrls, setShowFullUrls] = useState(false)
  const [person, setPerson] = useState("pedro")

  return (
    <div className="flex flex-col items-start gap-3">
      <ContextMenu>
        <ContextMenuTrigger
          render={
            <div className="flex aspect-video w-full max-w-xs items-center justify-center rounded-xl border border-dashed text-sm text-muted-foreground select-none focus-visible:outline-2 focus-visible:outline-ring" />
          }
          data-demo="context-menu-trigger"
          role="button"
          tabIndex={0}
        >
          <span className="hidden pointer-fine:inline-block">{demoLabels.rightClick}</span>
          <span className="hidden pointer-coarse:inline-block">{demoLabels.longPress}</span>
        </ContextMenuTrigger>
        <ContextMenuContent data-demo="context-menu-content" className="w-48">
          <ContextMenuGroup>
            <ContextMenuItem>
              {demoLabels.back}
              <ContextMenuShortcut>⌘[</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem disabled>
              {demoLabels.forward}
              <ContextMenuShortcut>⌘]</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              {demoLabels.reload}
              <ContextMenuShortcut>⌘R</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuSub>
              <ContextMenuSubTrigger>{demoLabels.moreTools}</ContextMenuSubTrigger>
              <ContextMenuSubContent className="w-44">
                <ContextMenuGroup>
                  <ContextMenuItem>{demoLabels.savePage}</ContextMenuItem>
                  <ContextMenuItem>{demoLabels.createShortcut}</ContextMenuItem>
                  <ContextMenuItem>{demoLabels.nameWindow}</ContextMenuItem>
                </ContextMenuGroup>
                <ContextMenuSeparator />
                <ContextMenuGroup>
                  <ContextMenuItem>{demoLabels.devTools}</ContextMenuItem>
                </ContextMenuGroup>
                <ContextMenuSeparator />
                <ContextMenuGroup>
                  <ContextMenuItem variant="destructive">{demoLabels.delete}</ContextMenuItem>
                </ContextMenuGroup>
              </ContextMenuSubContent>
            </ContextMenuSub>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuCheckboxItem checked={showBookmarks} onCheckedChange={setShowBookmarks}>
              {demoLabels.showBookmarks}
            </ContextMenuCheckboxItem>
            <ContextMenuCheckboxItem checked={showFullUrls} onCheckedChange={setShowFullUrls}>
              {demoLabels.showFullUrls}
            </ContextMenuCheckboxItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuRadioGroup
              value={person}
              onValueChange={(value) => setPerson(String(value))}
            >
              <ContextMenuLabel>{demoLabels.people}</ContextMenuLabel>
              <ContextMenuRadioItem value="pedro">Pedro Duarte</ContextMenuRadioItem>
              <ContextMenuRadioItem value="colm">Colm Tuite</ContextMenuRadioItem>
            </ContextMenuRadioGroup>
          </ContextMenuGroup>
        </ContextMenuContent>
      </ContextMenu>
      <p className="text-xs text-muted-foreground" data-demo="context-menu-status">
        {demoLabels.status(showBookmarks, person === "pedro" ? "Pedro Duarte" : "Colm Tuite")}
      </p>
    </div>
  )
}
