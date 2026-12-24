import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@registry/ui/menubar"
import { useState } from "react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    file: "文件",
    newTab: "新建标签页",
    newWindow: "新建窗口",
    incognito: "新建无痕窗口",
    share: "分享",
    emailLink: "邮件链接",
    messages: "消息",
    notes: "备忘录",
    print: "打印...",
    edit: "编辑",
    undo: "撤销",
    redo: "重做",
    find: "查找",
    searchWeb: "搜索网页",
    findEllipsis: "查找...",
    findNext: "查找下一个",
    findPrev: "查找上一个",
    cut: "剪切",
    copy: "复制",
    paste: "粘贴",
    view: "视图",
    bookmarksBar: "书签栏",
    fullUrls: "完整网址",
    reload: "重新加载",
    forceReload: "强制重新加载",
    toggleFullscreen: "切换全屏",
    hideSidebar: "隐藏侧边栏",
    profiles: "配置文件",
    editEllipsis: "编辑...",
    addProfile: "添加配置文件...",
  },
  en: {
    file: "File",
    newTab: "New Tab",
    newWindow: "New Window",
    incognito: "New Incognito Window",
    share: "Share",
    emailLink: "Email link",
    messages: "Messages",
    notes: "Notes",
    print: "Print...",
    edit: "Edit",
    undo: "Undo",
    redo: "Redo",
    find: "Find",
    searchWeb: "Search the web",
    findEllipsis: "Find...",
    findNext: "Find Next",
    findPrev: "Find Previous",
    cut: "Cut",
    copy: "Copy",
    paste: "Paste",
    view: "View",
    bookmarksBar: "Bookmarks Bar",
    fullUrls: "Full URLs",
    reload: "Reload",
    forceReload: "Force Reload",
    toggleFullscreen: "Toggle Fullscreen",
    hideSidebar: "Hide Sidebar",
    profiles: "Profiles",
    editEllipsis: "Edit...",
    addProfile: "Add Profile...",
  },
} as const

export function MenubarOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const [bookmarksBar, setBookmarksBar] = useState(false)
  const [fullUrls, setFullUrls] = useState(true)
  const [profile, setProfile] = useState("benoit")

  return (
    <Menubar className="w-fit">
      <MenubarMenu>
        <MenubarTrigger>{demoLabels.file}</MenubarTrigger>
        <MenubarContent data-demo="menubar-file-content">
          <MenubarGroup>
            <MenubarItem>
              {demoLabels.newTab} <MenubarShortcut>⌘T</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              {demoLabels.newWindow} <MenubarShortcut>⌘N</MenubarShortcut>
            </MenubarItem>
            <MenubarItem disabled>{demoLabels.incognito}</MenubarItem>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarGroup>
            <MenubarSub>
              <MenubarSubTrigger>{demoLabels.share}</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarGroup>
                  <MenubarItem>{demoLabels.emailLink}</MenubarItem>
                  <MenubarItem>{demoLabels.messages}</MenubarItem>
                  <MenubarItem>{demoLabels.notes}</MenubarItem>
                </MenubarGroup>
              </MenubarSubContent>
            </MenubarSub>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarGroup>
            <MenubarItem>
              {demoLabels.print} <MenubarShortcut>⌘P</MenubarShortcut>
            </MenubarItem>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>{demoLabels.edit}</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup>
            <MenubarItem>
              {demoLabels.undo} <MenubarShortcut>⌘Z</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              {demoLabels.redo} <MenubarShortcut>⇧⌘Z</MenubarShortcut>
            </MenubarItem>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarGroup>
            <MenubarSub>
              <MenubarSubTrigger>{demoLabels.find}</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarGroup>
                  <MenubarItem>{demoLabels.searchWeb}</MenubarItem>
                </MenubarGroup>
                <MenubarSeparator />
                <MenubarGroup>
                  <MenubarItem>{demoLabels.findEllipsis}</MenubarItem>
                  <MenubarItem>{demoLabels.findNext}</MenubarItem>
                  <MenubarItem>{demoLabels.findPrev}</MenubarItem>
                </MenubarGroup>
              </MenubarSubContent>
            </MenubarSub>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarGroup>
            <MenubarItem>{demoLabels.cut}</MenubarItem>
            <MenubarItem>{demoLabels.copy}</MenubarItem>
            <MenubarItem>{demoLabels.paste}</MenubarItem>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>{demoLabels.view}</MenubarTrigger>
        <MenubarContent className="w-44">
          <MenubarGroup>
            <MenubarCheckboxItem checked={bookmarksBar} onCheckedChange={setBookmarksBar}>
              {demoLabels.bookmarksBar}
            </MenubarCheckboxItem>
            <MenubarCheckboxItem checked={fullUrls} onCheckedChange={setFullUrls}>
              {demoLabels.fullUrls}
            </MenubarCheckboxItem>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarGroup>
            <MenubarItem inset>
              {demoLabels.reload} <MenubarShortcut>⌘R</MenubarShortcut>
            </MenubarItem>
            <MenubarItem disabled inset>
              {demoLabels.forceReload} <MenubarShortcut>⇧⌘R</MenubarShortcut>
            </MenubarItem>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarGroup>
            <MenubarItem inset>{demoLabels.toggleFullscreen}</MenubarItem>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarGroup>
            <MenubarItem inset>{demoLabels.hideSidebar}</MenubarItem>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>{demoLabels.profiles}</MenubarTrigger>
        <MenubarContent>
          <MenubarRadioGroup value={profile} onValueChange={(value) => setProfile(String(value))}>
            <MenubarRadioItem value="andy">Andy</MenubarRadioItem>
            <MenubarRadioItem value="benoit">Benoit</MenubarRadioItem>
            <MenubarRadioItem value="luis">Luis</MenubarRadioItem>
          </MenubarRadioGroup>
          <MenubarSeparator />
          <MenubarGroup>
            <MenubarItem inset>{demoLabels.editEllipsis}</MenubarItem>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarGroup>
            <MenubarItem inset>{demoLabels.addProfile}</MenubarItem>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
