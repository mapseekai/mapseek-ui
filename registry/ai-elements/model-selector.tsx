"use client"

import { IconChevronDown } from "@tabler/icons-react"
import { Fragment, type ReactNode, useMemo, useState } from "react"

import { cn } from "@/registry/lib/utils"
import { Button } from "@/registry/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/registry/ui/dropdown-menu"

// Adapted by Mapseek from shadcn/ui Base UI AI Elements (MIT).

export interface ModelSelectorOption {
  /** A stable, unique value passed to onValueChange. */
  id: string
  name: string
  provider?: string
  description?: string
  logo?: ReactNode
  disabled?: boolean
}

export interface ModelSelectorProps {
  models: readonly ModelSelectorOption[]
  value?: string
  onValueChange: (value: string) => void
  disabled?: boolean
  align?: "start" | "center" | "end"
  className?: string
  contentClassName?: string
  labels?: {
    title?: string
    placeholder?: string
  }
}

interface ModelGroup {
  provider?: string
  items: ModelSelectorOption[]
}

function groupModelsByProvider(models: readonly ModelSelectorOption[]): ModelGroup[] {
  const groups: ModelGroup[] = []
  const byProvider = new Map<string, ModelGroup>()

  for (const model of models) {
    const key = model.provider ?? ""
    let group = byProvider.get(key)
    if (!group) {
      group = { provider: model.provider, items: [] }
      byProvider.set(key, group)
      groups.push(group)
    }
    group.items.push(model)
  }

  return groups
}

/** Chooses one model from a provider-grouped dropdown menu while the caller owns the selected value. */
export function ModelSelector({
  models,
  value,
  onValueChange,
  disabled,
  align = "start",
  className,
  contentClassName,
  labels,
}: ModelSelectorProps) {
  const [open, setOpen] = useState(false)

  if (disabled && open) setOpen(false)

  const groups = useMemo(() => groupModelsByProvider(models), [models])
  const selectedModel = models.find((model) => model.id === value)
  const title = labels?.title ?? "Model"
  const triggerLabel = selectedModel?.name ?? labels?.placeholder ?? title

  return (
    <DropdownMenu open={open} onOpenChange={(next) => setOpen(!disabled && next)}>
      <DropdownMenuTrigger
        aria-label={selectedModel ? `${title}: ${triggerLabel}` : triggerLabel}
        className={cn("max-w-full min-w-0", className)}
        data-slot="model-selector-trigger"
        disabled={disabled}
        render={<Button type="button" size="sm" variant="outline" />}
      >
        {selectedModel?.logo && (
          <span aria-hidden className="flex size-4 shrink-0 items-center justify-center">
            {selectedModel.logo}
          </span>
        )}
        <span className="min-w-0 flex-1 truncate text-start">{triggerLabel}</span>
        <IconChevronDown aria-hidden className="size-3.5 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align={align}
        className={cn("w-56", contentClassName)}
        data-slot="model-selector-content"
      >
        <DropdownMenuRadioGroup
          value={value ?? ""}
          onValueChange={(next) => {
            if (typeof next === "string") onValueChange(next)
          }}
        >
          {groups.map((group, index) => (
            <Fragment key={group.provider ?? "__ungrouped"}>
              {index > 0 && <DropdownMenuSeparator />}
              <DropdownMenuGroup>
                {group.provider && <DropdownMenuLabel>{group.provider}</DropdownMenuLabel>}
                {group.items.map((model) => (
                  <DropdownMenuRadioItem
                    key={model.id}
                    value={model.id}
                    disabled={disabled || model.disabled}
                    closeOnClick
                  >
                    {model.logo && (
                      <span
                        aria-hidden
                        className="flex size-4 shrink-0 items-center justify-center"
                      >
                        {model.logo}
                      </span>
                    )}
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <span className="truncate text-body-md-medium">{model.name}</span>
                      {model.description && (
                        <span className="truncate text-body-sm text-muted-foreground">
                          {model.description}
                        </span>
                      )}
                    </span>
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuGroup>
            </Fragment>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
