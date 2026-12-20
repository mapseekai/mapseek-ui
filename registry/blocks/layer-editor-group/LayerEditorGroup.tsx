import { IconFlag } from "@tabler/icons-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { cn } from "@/lib/utils"
import type { LayerEditorGroupProps } from "./types"

export function LayerEditorGroup({
  sections,
  defaultOpenIds,
  headerHeight = 36,
  stickyOffset = 0,
  className,
  itemClassName,
  headerClassName,
  triggerClassName,
  contentClassName,
}: LayerEditorGroupProps) {
  return (
    <Accordion
      multiple
      defaultValue={defaultOpenIds ?? sections.map((section) => section.id)}
      className={cn("isolate", className)}
    >
      {sections.map((section, stickyIndex) => {
        const Icon = section.icon ?? IconFlag
        const headerStyle = {
          height: `${headerHeight}px`,
          top: `${stickyOffset + stickyIndex * headerHeight}px`,
        }

        return (
          <AccordionItem
            variant="panel"
            key={section.id}
            value={section.id}
            className={cn("contents", itemClassName, section.className)}
          >
            <div
              className={cn(
                "sticky z-10 flex items-stretch border-b border-border bg-muted [&>h3]:flex [&>h3]:h-full [&>h3]:w-full",
                headerClassName,
                section.headerClassName,
              )}
              style={headerStyle}
            >
              <AccordionTrigger
                variant="panel"
                data-wd-key={
                  section.dataWdKey ? `layer-editor-group:${section.dataWdKey}` : undefined
                }
                className={cn(
                  "flex h-full w-full items-center [&_[data-slot=accordion-trigger-icon]]:ms-auto [&_[data-slot=accordion-trigger-icon]]:self-center",
                  triggerClassName,
                  section.triggerClassName,
                )}
              >
                <span className="flex h-full min-w-0 flex-1 items-center gap-2">
                  <Icon aria-hidden="true" size={14} stroke={1.5} className="shrink-0" />
                  <span className="truncate">{section.title}</span>
                </span>
              </AccordionTrigger>
            </div>
            <AccordionContent
              variant="flush"
              className={cn(contentClassName, section.contentClassName)}
            >
              {section.children}
            </AccordionContent>
          </AccordionItem>
        )
      })}
    </Accordion>
  )
}
