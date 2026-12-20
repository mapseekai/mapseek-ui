import { IconDotsVertical, IconX } from "@tabler/icons-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import { LayerEditorGroup } from "../layer-editor-group"
import type { LayerStyleEditorProps, LayerStyleEditorTab } from "./types"

function LayerStyleEditorPanel({ tab }: { tab: LayerStyleEditorTab }) {
  const [hasMounted, setHasMounted] = useState(false)

  return (
    <TabsContent
      value={tab.id}
      className={cn("mt-0 h-full", tab.contentClassName)}
      keepMounted={tab.keepMounted && hasMounted}
      ref={
        tab.keepMounted && !hasMounted
          ? (panel) => {
              if (panel) setHasMounted(true)
            }
          : undefined
      }
    >
      <LayerEditorGroup key={tab.groupKey ?? tab.id} sections={tab.sections} />
    </TabsContent>
  )
}

export function LayerStyleEditor({
  title,
  tabs,
  ariaLabel,
  dataWdKey,
  defaultTabId = tabs[0]?.id,
  actions = [],
  actionMenuLabel = "Layer options",
  actionMenuDataWdKey,
  closeLabel = "Close",
  onClose,
  className,
  headerClassName,
  scrollClassName,
  footerClassName,
}: LayerStyleEditorProps) {
  return (
    <section
      data-slot="layer-style-editor"
      data-wd-key={dataWdKey}
      role={ariaLabel ? "main" : undefined}
      aria-label={ariaLabel}
      className={cn(
        "flex h-full w-full flex-col overflow-hidden rounded-lg bg-card text-card-foreground",
        className,
      )}
    >
      <header
        data-slot="layer-style-editor-header"
        data-wd-key={dataWdKey ? `${dataWdKey}.header` : undefined}
        className={cn(
          "z-20 flex h-10 shrink-0 items-center border-b border-border bg-card px-3",
          headerClassName,
        )}
      >
        <h2 className="m-0 grow truncate pr-2 text-body-lg-medium leading-none">{title}</h2>
        <div className="flex items-center gap-1.5">
          {actions.length > 0 ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label={actionMenuLabel}
                    title={actionMenuLabel}
                    data-wd-key={actionMenuDataWdKey}
                  />
                }
              >
                <IconDotsVertical stroke={1.75} />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-35">
                <DropdownMenuGroup>
                  {actions.map((action) => (
                    <DropdownMenuItem
                      key={action.id}
                      disabled={action.disabled}
                      variant={action.variant}
                      data-wd-key={action.dataWdKey}
                      onClick={(event) => {
                        event.stopPropagation()
                        action.onSelect()
                      }}
                    >
                      {action.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : null}
          {onClose ? (
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={onClose}
              aria-label={closeLabel}
              title={closeLabel}
            >
              <IconX stroke={1.75} />
            </Button>
          ) : null}
        </div>
      </header>

      <Tabs defaultValue={defaultTabId} className="flex grow flex-col overflow-hidden">
        <div
          className={cn("grow overflow-y-auto pb-16", scrollClassName)}
          style={{ scrollbarGutter: "stable" }}
        >
          {tabs.map((tab) => (
            <LayerStyleEditorPanel key={tab.id} tab={tab} />
          ))}
        </div>

        <Separator className="w-full" />
        <div
          data-slot="layer-style-editor-footer"
          className={cn("shrink-0 bg-card px-2 py-1", footerClassName)}
        >
          <TabsList
            variant="primary"
            className="grid h-8 w-full"
            style={{
              gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))`,
            }}
          >
            {tabs.map((tab) => (
              <TabsTrigger key={tab.id} value={tab.id} className={"h-7"}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
      </Tabs>
    </section>
  )
}
