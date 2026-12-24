import { Button } from "@registry/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@registry/ui/dropdown-menu"
import { useState } from "react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    open: "打开菜单",
    myAccount: "我的账户",
    profile: "个人资料",
    billing: "账单",
    settings: "设置",
    team: "团队",
    inviteUsers: "邀请成员",
    email: "邮件",
    message: "消息",
    more: "更多...",
    newTeam: "新建团队",
    support: "支持",
    logout: "退出登录",
    options: "视图选项",
    statusBar: "状态栏",
    panel: "底栏面板",
    position: "面板位置",
    top: "顶部",
    bottom: "底部",
    right: "右侧",
  },
  en: {
    open: "Open",
    myAccount: "My Account",
    profile: "Profile",
    billing: "Billing",
    settings: "Settings",
    team: "Team",
    inviteUsers: "Invite users",
    email: "Email",
    message: "Message",
    more: "More...",
    newTeam: "New Team",
    support: "Support",
    logout: "Log out",
    options: "View options",
    statusBar: "Status Bar",
    panel: "Panel",
    position: "Panel Position",
    top: "Top",
    bottom: "Bottom",
    right: "Right",
  },
} as const

export function DropdownMenuOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const [showStatusBar, setShowStatusBar] = useState(true)
  const [showPanel, setShowPanel] = useState(false)
  const [position, setPosition] = useState("bottom")

  return (
    <div className="flex flex-wrap gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button data-demo="dropdown-menu-trigger" variant="outline">
              {demoLabels.open}
            </Button>
          }
        />
        <DropdownMenuContent data-demo="dropdown-menu-content" className="w-44" align="start">
          <DropdownMenuGroup>
            <DropdownMenuLabel>{demoLabels.myAccount}</DropdownMenuLabel>
            <DropdownMenuItem>
              {demoLabels.profile}
              <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              {demoLabels.billing}
              <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              {demoLabels.settings}
              <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>{demoLabels.team}</DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>{demoLabels.inviteUsers}</DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent>
                  <DropdownMenuItem>{demoLabels.email}</DropdownMenuItem>
                  <DropdownMenuItem>{demoLabels.message}</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>{demoLabels.more}</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
            <DropdownMenuItem>
              {demoLabels.newTeam}
              <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>GitHub</DropdownMenuItem>
            <DropdownMenuItem>{demoLabels.support}</DropdownMenuItem>
            <DropdownMenuItem disabled>API</DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>
              {demoLabels.logout}
              <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline">{demoLabels.options}</Button>} />
        <DropdownMenuContent className="w-44" align="start">
          <DropdownMenuGroup>
            <DropdownMenuLabel>{demoLabels.options}</DropdownMenuLabel>
            <DropdownMenuCheckboxItem checked={showStatusBar} onCheckedChange={setShowStatusBar}>
              {demoLabels.statusBar}
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem checked={showPanel} onCheckedChange={setShowPanel}>
              {demoLabels.panel}
            </DropdownMenuCheckboxItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>{demoLabels.position}</DropdownMenuLabel>
            <DropdownMenuRadioGroup
              value={position}
              onValueChange={(value) => setPosition(String(value))}
            >
              <DropdownMenuRadioItem value="top">{demoLabels.top}</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="bottom">{demoLabels.bottom}</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="right">{demoLabels.right}</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
