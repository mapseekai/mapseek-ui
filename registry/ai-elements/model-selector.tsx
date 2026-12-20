"use client"

import { IconChevronDown } from "@tabler/icons-react"
import { defaultFilter } from "cmdk"
import { type ComponentProps, type ReactNode, useLayoutEffect, useState } from "react"

import { cn } from "@/registry/lib/utils"
import { Button } from "@/registry/ui/button"
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/registry/ui/command"
import { Dialog, DialogContent, DialogTrigger } from "@/registry/ui/dialog"

// Adapted by Mapseek from Vercel AI Elements (Apache-2.0).

export interface ModelSelectorOption {
  /** A stable, unique value passed to onValueChange. */
  id: string
  name: string
  provider?: string
  description?: string
  logo?: ReactNode
  keywords?: readonly string[]
  disabled?: boolean
}

export interface ModelSelectorProps {
  models: readonly ModelSelectorOption[]
  value?: string
  onValueChange: (value: string) => void
  disabled?: boolean
  className?: string
  labels?: {
    title?: string
    placeholder?: string
    search?: string
    empty?: string
    selected?: string
    close?: string
  }
}

// A literal JSX asChild is rewritten to Base UI's render prop by the shadcn CLI.
const cmdkSlot = { asChild: true }

function ModelSelectorListbox(props: ComponentProps<"div">) {
  return <div {...props} />
}

/** Chooses one model with a searchable dialog while the caller owns the selected value. */
export function ModelSelector({
  models,
  value,
  onValueChange,
  disabled,
  className,
  labels,
}: ModelSelectorProps) {
  const [query, setQuery] = useState<string | null>(null)
  const [highlightedValue, setHighlightedValue] = useState("")
  const [activeItem, setActiveItem] = useState<HTMLDivElement | null>(null)

  const open = query !== null
  if (disabled && open) setQuery(null)

  // Keep mounted rows stable when a provider refreshes names or keywords.
  const matches = query
    ? models
        .map((model) => ({
          model,
          score: defaultFilter(model.id, query, [
            model.name,
            model.provider ?? "",
            model.description ?? "",
            ...(model.keywords ?? []),
          ]),
        }))
        .filter(({ score }) => score > 0)
        .sort((a, b) => b.score - a.score)
        .map(({ model }) => model)
    : models

  let activeIndex = -1
  if (open && !disabled) {
    activeIndex = matches.findIndex(
      (model) => !model.disabled && JSON.stringify(model.id) === highlightedValue,
    )
    if (activeIndex < 0) activeIndex = matches.findIndex((model) => !model.disabled)
  }
  const activeModel = matches[activeIndex]
  useLayoutEffect(() => {
    if (activeIndex >= 0) activeItem?.scrollIntoView({ block: "nearest" })
  }, [activeItem, activeIndex])

  const commandValue = activeModel ? JSON.stringify(activeModel.id) : ""
  if (commandValue !== highlightedValue) setHighlightedValue(commandValue)

  // cmdk can leave the active descendant stale when its controlled value changes.
  const activeOptionId = activeModel ? activeItem?.id : undefined
  const selectedModel = models.find((model) => model.id === value)
  const title = labels?.title ?? "Choose a model"
  const search = labels?.search ?? "Search models"
  const triggerLabel = selectedModel?.name ?? labels?.placeholder ?? title

  return (
    <Dialog open={open} onOpenChange={(next) => setQuery(next ? "" : null)}>
      <DialogTrigger
        aria-label={selectedModel ? `${title}: ${triggerLabel}` : triggerLabel}
        className={cn("max-w-full min-w-0", className)}
        data-slot="model-selector-trigger"
        disabled={disabled}
        render={<Button type="button" variant="outline" />}
      >
        {selectedModel?.logo && (
          <span aria-hidden className="flex size-4 shrink-0 items-center justify-center">
            {selectedModel.logo}
          </span>
        )}
        <span className="min-w-0 flex-1 truncate text-start">{triggerLabel}</span>
        <IconChevronDown aria-hidden className="size-3.5 text-muted-foreground" />
      </DialogTrigger>
      <DialogContent
        className="sm:max-w-md"
        closeLabel={labels?.close}
        title={title}
        variant="flush"
      >
        <Command
          data-slot="model-selector-command"
          label={search}
          onValueChange={setHighlightedValue}
          shouldFilter={false}
          value={commandValue}
        >
          <CommandInput
            aria-label={search}
            {...cmdkSlot}
            onValueChange={(next) => {
              setQuery(next)
              setHighlightedValue("")
            }}
            placeholder={search}
            value={query ?? ""}
          >
            <input aria-activedescendant={activeOptionId} />
          </CommandInput>
          <CommandList {...cmdkSlot} className="max-h-[min(18rem,50dvh)]" label={title}>
            <ModelSelectorListbox aria-activedescendant={activeOptionId}>
              <CommandEmpty>{labels?.empty ?? "No models found"}</CommandEmpty>
              {matches.map((model) => {
                const { id, name, provider, description, logo } = model
                const selected = id === value

                return (
                  <CommandItem
                    key={id}
                    data-checked={selected || undefined}
                    disabled={disabled || model.disabled}
                    onSelect={() => {
                      onValueChange(id)
                      setQuery(null)
                    }}
                    ref={id === activeModel?.id ? setActiveItem : undefined}
                    // cmdk trims raw values, but IDs must round-trip exactly.
                    value={JSON.stringify(id)}
                  >
                    {logo && (
                      <span
                        aria-hidden
                        className="flex size-4 shrink-0 items-center justify-center"
                      >
                        {logo}
                      </span>
                    )}
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <span className="truncate text-body-md-medium">{name}</span>
                      {(provider || description) && (
                        <span className="truncate text-body-sm text-muted-foreground">
                          {[provider, description].filter(Boolean).join(" · ")}
                        </span>
                      )}
                    </span>
                    {selected && <span className="sr-only">{labels?.selected ?? "Selected"}</span>}
                  </CommandItem>
                )
              })}
            </ModelSelectorListbox>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  )
}
