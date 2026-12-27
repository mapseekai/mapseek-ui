"use client"

// Adapted by Mapseek from Dice UI (MIT).
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import {
  IconCheck,
  IconChevronDown,
  IconListDetails,
  IconPlus,
  IconSearch,
  IconTrash,
} from "@tabler/icons-react"
import * as React from "react"

import { cn } from "@/registry/lib/utils"
import { Button } from "@/registry/ui/button"
import { Input } from "@/registry/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/ui/select"
import {
  addQueryNode,
  createQueryGroup,
  createQueryRule,
  getIsQueryGroup,
  getIsQueryRuleMultiple,
  getQueryOperatorLabel,
  getQueryOperators,
  type QueryCombinator,
  type QueryField,
  type QueryFieldOption,
  type QueryGroup,
  type QueryNode,
  type QueryRule,
  type QueryValue,
  removeQueryNode,
  setQueryRuleField,
  setQueryRuleOperator,
  setQueryRuleValues,
  updateQueryNode,
} from "./query-builder-core"

const useIsoLayoutEffect = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect

const ROOT_NAME = "QueryBuilder"
const GROUP_NAME = "QueryBuilderGroup"
const GROUP_HEADER_NAME = "QueryBuilderGroupHeader"
const GROUP_TITLE_NAME = "QueryBuilderGroupTitle"
const GROUP_FOOTER_NAME = "QueryBuilderGroupFooter"
const GROUP_CONTENT_NAME = "QueryBuilderGroupContent"
const RULE_LIST_NAME = "QueryBuilderRuleList"
const RULE_NAME = "QueryBuilderRule"
const COMBINATOR_NAME = "QueryBuilderCombinator"
const CONNECTOR_NAME = "QueryBuilderConnector"
const NEGATE_NAME = "QueryBuilderNegate"
const FIELD_NAME = "QueryBuilderField"
const OPERATOR_NAME = "QueryBuilderOperator"
const VALUE_NAME = "QueryBuilderValue"
const ADD_RULE_NAME = "QueryBuilderAddRule"
const ADD_GROUP_NAME = "QueryBuilderAddGroup"
const REMOVE_NAME = "QueryBuilderRemove"

interface DivProps extends React.ComponentProps<"div">, useRender.ComponentProps<"div"> {}

const DEFAULT_LABELS = {
  where: "Where",
  and: "And",
  or: "Or",
  all: "All",
  any: "Any",
  not: "Not",
  combinator: "Combinator",
  matchAll: "All of the following are true…",
  matchAny: "Any of the following are true…",
  matchNotAll: "Not all of the following are true…",
  matchNone: "None of the following are true…",
  field: "Field",
  searchFields: "Search fields",
  noFields: "No fields found.",
  operator: "Operator",
  operatorLabel: getQueryOperatorLabel,
  searchOperators: "Search operators",
  noOperators: "No operators found.",
  enterValue: "Enter a value",
  selectValue: "Select a value",
  selectValues: "Select values",
  searchValues: (field: string) => `Search ${field.toLowerCase()}`,
  selected: (count: number) => `${count} selected`,
  noValue: "no value",
  noValues: "No results.",
  clear: "Clear",
  between: "and",
  from: "from",
  to: "to",
  true: "True",
  false: "False",
  addRule: "Add rule",
  addGroup: "Add group",
  removeRule: "Remove rule",
  removeGroup: "Remove group",
}

type QueryBuilderLabels = typeof DEFAULT_LABELS

interface QueryBuilderContextValue {
  fields: QueryField[]
  labels: QueryBuilderLabels
  value: QueryGroup
  setValue: (updater: (value: QueryGroup) => QueryGroup) => void
  maxDepth: number
  disabled: boolean
}

const QueryBuilderContext = React.createContext<QueryBuilderContextValue | null>(null)

function useQueryBuilderContext(consumerName: string) {
  const context = React.useContext(QueryBuilderContext)
  if (!context) {
    throw new Error(`\`${consumerName}\` must be used within \`${ROOT_NAME}\``)
  }
  return context
}

interface GroupContextValue {
  group: QueryGroup
  depth: number
  isRoot: boolean
}

const GroupContext = React.createContext<GroupContextValue | null>(null)

function useGroupContext(consumerName: string) {
  const context = React.useContext(GroupContext)
  if (!context) {
    throw new Error(`\`${consumerName}\` must be used within \`${GROUP_NAME}\``)
  }
  return context
}

const NestedGroupContext = React.createContext<QueryGroup | null>(null)
const GroupTemplateContext = React.createContext<QueryBuilderGroupProps | null>(null)

interface NodeContextValue {
  index: number
  group: QueryGroup
}

const NodeContext = React.createContext<NodeContextValue | null>(null)
const RuleContext = React.createContext<QueryRule | null>(null)

function useRuleContext(consumerName: string) {
  const context = React.useContext(RuleContext)
  if (!context) {
    throw new Error(`\`${consumerName}\` must be used within \`${RULE_NAME}\``)
  }
  return context
}

function useQueryActions(consumerName: string) {
  const { setValue } = useQueryBuilderContext(consumerName)
  return React.useMemo(
    () => ({
      update: (id: string, updater: (node: QueryNode) => QueryNode) =>
        setValue((value) => updateQueryNode(value, id, updater)),
      add: (groupId: string, node: QueryNode) =>
        setValue((value) => addQueryNode(value, groupId, node)),
      remove: (id: string) => setValue((value) => removeQueryNode(value, id)),
    }),
    [setValue],
  )
}

interface QueryPickerOption {
  label: string
  value: string
  icon?: React.ComponentType<React.ComponentProps<"svg">>
}

interface QueryPickerProps {
  options: QueryPickerOption[]
  selectedValues: string[]
  multiple?: boolean
  onSelectValue: (value: string) => void
  onClear?: () => void
  clearLabel?: string
  searchPlaceholder: string
  emptyText: string
  trigger: React.ReactElement<Record<string, unknown>>
}

function QueryPicker({
  options,
  selectedValues,
  multiple = false,
  onSelectValue,
  onClear,
  clearLabel,
  searchPlaceholder,
  emptyText,
  trigger,
}: QueryPickerProps) {
  const [open, setOpen] = React.useState(false)
  const [search, setSearch] = React.useState("")
  const [activeIndex, setActiveIndex] = React.useState(0)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const listRef = React.useRef<HTMLDivElement>(null)
  const listId = React.useId()
  const selectedSet = React.useMemo(() => new Set(selectedValues), [selectedValues])

  const filtered = React.useMemo(() => {
    const keyword = search.trim().toLowerCase()
    if (!keyword) return options
    return options.filter(
      (option) =>
        option.label.toLowerCase().includes(keyword) ||
        option.value.toLowerCase().includes(keyword),
    )
  }, [options, search])

  const clampedIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : -1

  React.useEffect(() => {
    if (!open) {
      setSearch("")
      setActiveIndex(0)
      return
    }
    const frame = requestAnimationFrame(() => {
      inputRef.current?.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(frame)
  }, [open])

  const scrollOptionIntoList = React.useCallback((index: number) => {
    const list = listRef.current
    if (!list) return
    const item = list.querySelector<HTMLElement>(`[data-option-index="${index}"]`)
    if (!item) return
    const itemTop = item.offsetTop
    const itemBottom = itemTop + item.offsetHeight
    if (itemTop < list.scrollTop) {
      list.scrollTop = itemTop
    } else if (itemBottom > list.scrollTop + list.clientHeight) {
      list.scrollTop = itemBottom - list.clientHeight
    }
  }, [])

  const selectOption = React.useCallback(
    (value: string) => {
      onSelectValue(value)
      if (!multiple) setOpen(false)
    },
    [multiple, onSelectValue],
  )

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={trigger} />
      <PopoverContent variant="flush" align="start" className="w-52">
        <div className="flex flex-col overflow-hidden rounded-lg bg-popover p-1 text-popover-foreground">
          <div className="p-1 pb-0">
            <div className="flex h-8 items-center gap-1.5 rounded-md border border-border/60 bg-input-surface px-2">
              <IconSearch aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded={open}
                aria-controls={listId}
                aria-activedescendant={
                  clampedIndex >= 0 ? `${listId}-opt-${clampedIndex}` : undefined
                }
                aria-autocomplete="list"
                autoComplete="off"
                placeholder={searchPlaceholder}
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value)
                  setActiveIndex(0)
                }}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault()
                    if (filtered.length === 0) return
                    const next = (clampedIndex + 1) % filtered.length
                    setActiveIndex(next)
                    scrollOptionIntoList(next)
                  } else if (event.key === "ArrowUp") {
                    event.preventDefault()
                    if (filtered.length === 0) return
                    const next = (clampedIndex - 1 + filtered.length) % filtered.length
                    setActiveIndex(next)
                    scrollOptionIntoList(next)
                  } else if (event.key === "Home") {
                    event.preventDefault()
                    setActiveIndex(0)
                    scrollOptionIntoList(0)
                  } else if (event.key === "End") {
                    event.preventDefault()
                    const last = Math.max(0, filtered.length - 1)
                    setActiveIndex(last)
                    scrollOptionIntoList(last)
                  } else if (event.key === "Enter" && clampedIndex >= 0) {
                    event.preventDefault()
                    const target = filtered[clampedIndex]
                    if (target) selectOption(target.value)
                  }
                }}
                className="w-full min-w-0 bg-transparent text-body-md text-foreground outline-hidden placeholder:text-muted-foreground"
              />
            </div>
          </div>

          <div
            ref={listRef}
            id={listId}
            role="listbox"
            aria-multiselectable={multiple || undefined}
            className="no-scrollbar relative max-h-64 overflow-x-hidden overflow-y-auto p-1"
          >
            {filtered.length === 0 ? (
              <div className="py-5 text-center text-body-sm text-muted-foreground">{emptyText}</div>
            ) : (
              <div className="flex flex-col gap-0.5 py-0.5">
                {filtered.map((option, index) => {
                  const isSelected = selectedSet.has(option.value)
                  const isHighlighted = index === clampedIndex
                  const Icon = option.icon
                  return (
                    <button
                      key={option.value}
                      id={`${listId}-opt-${index}`}
                      type="button"
                      role="option"
                      tabIndex={-1}
                      data-option-index={index}
                      aria-selected={isSelected}
                      data-checked={isSelected || undefined}
                      data-highlighted={isHighlighted || undefined}
                      onPointerMove={() => {
                        if (activeIndex !== index) setActiveIndex(index)
                      }}
                      onPointerDown={(event) => {
                        event.preventDefault()
                      }}
                      onClick={() => selectOption(option.value)}
                      className="flex w-full cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-start text-body-md text-foreground outline-hidden select-none data-highlighted:bg-accent/50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
                    >
                      {Icon && <Icon aria-hidden="true" />}
                      <bdi className="flex-1 truncate">{option.label}</bdi>
                      {isSelected && (
                        <IconCheck aria-hidden="true" className="ms-auto text-primary" />
                      )}
                    </button>
                  )
                })}
              </div>
            )}
            {multiple && selectedValues.length > 0 && onClear && clearLabel && (
              <>
                <hr className="-mx-1 my-1 border-0 border-t border-border" />
                <button
                  type="button"
                  onPointerDown={(event) => {
                    event.preventDefault()
                  }}
                  onClick={() => onClear()}
                  className="flex w-full cursor-default items-center justify-center rounded-sm px-2 py-1.5 text-body-md text-muted-foreground outline-hidden select-none hover:bg-accent/50 hover:text-foreground"
                >
                  {clearLabel}
                </button>
              </>
            )}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

interface QueryBuilderProps extends Omit<DivProps, "defaultValue"> {
  fields: QueryField[]
  value?: QueryGroup
  defaultValue?: QueryGroup
  onValueChange?: (value: QueryGroup) => void
  maxDepth?: number
  labels?: Partial<QueryBuilderLabels>
  disabled?: boolean
}

function QueryBuilder({
  fields,
  value: valueProp,
  defaultValue,
  onValueChange: onValueChangeProp,
  maxDepth = 2,
  labels: labelsProp,
  disabled = false,
  className,
  render,
  ...props
}: QueryBuilderProps) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState(
    () => defaultValue ?? createQueryGroup(),
  )
  const isControlled = valueProp !== undefined
  const value = valueProp ?? uncontrolledValue

  const valueRef = React.useRef(value)
  useIsoLayoutEffect(() => {
    valueRef.current = value
  })

  const setValue = React.useCallback(
    (updater: (value: QueryGroup) => QueryGroup) => {
      const next = updater(valueRef.current)
      if (next === valueRef.current) return
      valueRef.current = next
      if (!isControlled) setUncontrolledValue(next)
      onValueChangeProp?.(next)
    },
    [isControlled, onValueChangeProp],
  )

  const labels = React.useMemo<QueryBuilderLabels>(
    () => ({
      ...DEFAULT_LABELS,
      ...Object.fromEntries(
        Object.entries(labelsProp ?? {}).filter(([, label]) => label !== undefined),
      ),
    }),
    [labelsProp],
  )

  const contextValue = React.useMemo<QueryBuilderContextValue>(
    () => ({ fields, labels, value, setValue, maxDepth, disabled }),
    [fields, labels, value, setValue, maxDepth, disabled],
  )

  return (
    <QueryBuilderContext.Provider value={contextValue}>
      {useRender({
        defaultTagName: "div",
        props: mergeProps<"div">(
          {
            role: "group",
            className: cn("flex min-w-64 flex-col gap-2 @container/query-builder", className),
          },
          props,
        ),
        render,
        state: {
          slot: "query-builder",
          disabled,
        },
      })}
    </QueryBuilderContext.Provider>
  )
}

interface QueryBuilderGroupProps extends Omit<DivProps, "children"> {
  children?: React.ReactNode | ((group: QueryGroup) => React.ReactNode)
}

function QueryBuilderGroup(groupProps: QueryBuilderGroupProps) {
  const { value } = useQueryBuilderContext(GROUP_NAME)
  const parent = React.useContext(GroupContext)
  const nestedGroup = React.useContext(NestedGroupContext)
  const template = React.useContext(GroupTemplateContext)

  const { className, render, ref, id, children, ...props } =
    parent && template
      ? {
          ...template,
          ...groupProps,
          className: cn(template.className, groupProps.className),
        }
      : groupProps

  const group = nestedGroup ?? value
  const depth = parent ? parent.depth + 1 : 0

  const groupContext = React.useMemo<GroupContextValue>(
    () => ({ group, depth, isRoot: !parent }),
    [group, depth, parent],
  )

  const element = useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        id,
        role: parent ? "listitem" : "group",
        className: cn(
          "flex items-start gap-1.5 @max-[28rem]/query-builder:flex-col @max-[28rem]/query-builder:items-stretch @max-[28rem]/query-builder:gap-1.5",
          className,
        ),
        children: typeof children === "function" ? children(group) : children,
      },
      props,
    ),
    render,
    ref,
    state: {
      slot: "query-builder-group",
      depth: String(depth),
      combinator: group.combinator,
      not: Boolean(group.not),
    },
  })

  const content = (
    <GroupContext.Provider value={groupContext}>
      <NestedGroupContext.Provider value={null}>{element}</NestedGroupContext.Provider>
    </GroupContext.Provider>
  )

  if (parent) return content

  return (
    <GroupTemplateContext.Provider value={{ className, render, children, ...props }}>
      {content}
    </GroupTemplateContext.Provider>
  )
}

function QueryBuilderGroupHeader({ className, render, ...props }: DivProps) {
  const { depth } = useGroupContext(GROUP_HEADER_NAME)

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn("flex items-center gap-1 ps-1 text-body-sm text-muted-foreground", className),
      },
      props,
    ),
    render,
    state: { slot: "query-builder-group-header", depth: String(depth) },
  })
}

function QueryBuilderGroupTitle({ className, children, render, ...props }: DivProps) {
  const { labels } = useQueryBuilderContext(GROUP_TITLE_NAME)
  const { group } = useGroupContext(GROUP_TITLE_NAME)
  const title =
    group.combinator === "and"
      ? group.not
        ? labels.matchNotAll
        : labels.matchAll
      : group.not
        ? labels.matchNone
        : labels.matchAny

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        dir: "auto",
        className: cn("flex-1 truncate", className),
        children: children ?? title,
      },
      props,
    ),
    render,
    state: { slot: "query-builder-group-title" },
  })
}

function QueryBuilderGroupFooter({ className, render, ...props }: DivProps) {
  const { depth } = useGroupContext(GROUP_FOOTER_NAME)

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn("flex items-center gap-1", className),
      },
      props,
    ),
    render,
    state: { slot: "query-builder-group-footer", depth: String(depth) },
  })
}

function QueryBuilderGroupContent({ className, render, ...props }: DivProps) {
  const { depth } = useGroupContext(GROUP_CONTENT_NAME)

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "flex min-w-0 flex-1 flex-col gap-1.5 @container/query-builder not-data-[depth=0]:rounded-lg not-data-[depth=0]:border not-data-[depth=0]:border-border not-data-[depth=0]:bg-muted/30 not-data-[depth=0]:p-2.5",
          className,
        ),
      },
      props,
    ),
    render,
    state: { slot: "query-builder-group-content", depth: String(depth) },
  })
}

interface QueryBuilderRuleListProps extends Omit<DivProps, "children"> {
  children?: React.ReactNode | ((node: QueryNode) => React.ReactNode)
}

function QueryBuilderRuleList({
  className,
  children,
  render,
  ...props
}: QueryBuilderRuleListProps) {
  const { group } = useGroupContext(RULE_LIST_NAME)

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        role: "list",
        className: cn("flex flex-col gap-1.5", className),
        children: (
          <>
            {group.rules.map((node, index) => (
              <NodeContext.Provider key={node.id} value={{ index, group }}>
                {getIsQueryGroup(node) ? (
                  <NestedGroupContext.Provider value={node}>
                    {typeof children === "function" ? children(node) : <QueryBuilderGroup />}
                  </NestedGroupContext.Provider>
                ) : (
                  <RuleContext.Provider value={node}>
                    {typeof children === "function" ? children(node) : children}
                  </RuleContext.Provider>
                )}
              </NodeContext.Provider>
            ))}
          </>
        ),
      },
      props,
    ),
    render,
    state: { slot: "query-builder-rule-list" },
  })
}

function QueryBuilderRule({ className, render, ...props }: DivProps) {
  const rule = useRuleContext(RULE_NAME)

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        role: "listitem",
        className: cn(
          "flex items-center gap-1.5 *:data-[slot=button-group]:min-w-0 @max-[28rem]/query-builder:gap-1.5 @max-[28rem]/query-builder:*:data-[slot=button-group]:flex-1 @max-[28rem]/query-builder:**:data-[slot=query-builder-select-icon]:hidden has-data-[operator=isBetween]:*:data-[slot=button-group]:flex-1 [&>[data-slot=button-group]>*:not(:first-child):focus-visible]:outline-1 [&>[data-slot=button-group]>*:not(:first-child):focus-visible]:outline-solid [&>[data-slot=button-group]>*:not(:first-child):focus-visible]:outline-ring [&>[data-slot=button-group]>*:not(:first-child):focus-visible]:-outline-offset-1 @max-[40rem]/query-builder:data-[operator=isBetween]:items-start @max-[40rem]/query-builder:data-[operator=isBetween]:*:data-[slot=button-group]:flex-wrap @max-[40rem]/query-builder:data-[operator=isBetween]:*:data-[slot=button-group]:gap-y-1",
          className,
        ),
      },
      props,
    ),
    render,
    state: { slot: "query-builder-rule", operator: rule.operator },
  })
}

interface CombinatorSelectProps extends React.ComponentProps<typeof SelectTrigger> {
  group: QueryGroup
  items: Record<QueryCombinator, string>
}

function CombinatorSelect({
  group,
  items,
  disabled: disabledProp,
  ...props
}: CombinatorSelectProps) {
  const { disabled, labels } = useQueryBuilderContext(COMBINATOR_NAME)
  const isDisabled = disabled || disabledProp
  const { update } = useQueryActions(COMBINATOR_NAME)

  return (
    <Select<QueryCombinator>
      items={(["and", "or"] as const).map((value) => ({
        value,
        label: items[value],
      }))}
      value={group.combinator}
      onValueChange={(combinator) => {
        if (!combinator) return
        update(group.id, (node) => (getIsQueryGroup(node) ? { ...node, combinator } : node))
      }}
      disabled={isDisabled}
    >
      <SelectTrigger size="sm" aria-label={labels.combinator} {...props}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {(["and", "or"] as const).map((combinator) => (
          <SelectItem key={combinator} value={combinator}>
            {items[combinator]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function QueryBuilderCombinator({
  className,
  ...props
}: React.ComponentProps<typeof SelectTrigger>) {
  const { labels } = useQueryBuilderContext(COMBINATOR_NAME)
  const { group } = useGroupContext(COMBINATOR_NAME)

  return (
    <CombinatorSelect
      group={group}
      items={{ and: labels.all, or: labels.any }}
      data-slot="query-builder-combinator"
      {...props}
      className={cn("w-20", className)}
    />
  )
}

function QueryBuilderConnector({ className, render, ...props }: DivProps) {
  const { labels } = useQueryBuilderContext(CONNECTOR_NAME)
  const node = React.useContext(NodeContext)

  const index = node?.index ?? 0
  const group = node?.group
  const target = group?.rules[index]
  const items = { and: labels.and, or: labels.or }

  const element = useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(props, {
      className: cn(
        "flex h-7 w-18 shrink-0 items-center data-[type=group]:mt-2 @max-[28rem]/query-builder:w-15 @max-[28rem]/query-builder:data-[type=group]:mt-0",
        className,
      ),
      children: !group ? null : index === 1 ? (
        <CombinatorSelect
          group={group}
          items={items}
          className="w-full rounded-md @max-[28rem]/query-builder:gap-1 @max-[28rem]/query-builder:px-1.5 @max-[28rem]/query-builder:[&_svg]:hidden"
        />
      ) : (
        <span className="ps-2 text-body-sm text-muted-foreground @max-[28rem]/query-builder:ps-1">
          {index === 0 ? labels.where : items[group.combinator]}
        </span>
      ),
    }),
    render,
    state: {
      slot: "query-builder-connector",
      type: target && getIsQueryGroup(target) ? "group" : "rule",
    },
  })

  if (!node) return null

  return element
}

function QueryBuilderNegate({
  onClick,
  children,
  className,
  disabled: disabledProp,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { disabled, labels } = useQueryBuilderContext(NEGATE_NAME)
  const isDisabled = disabled || disabledProp
  const { group } = useGroupContext(NEGATE_NAME)
  const { update } = useQueryActions(NEGATE_NAME)
  const isNegated = Boolean(group.not)

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      tone={isNegated ? "primary" : "muted"}
      selected={isNegated}
      aria-pressed={isNegated}
      data-slot="query-builder-negate"
      data-state={isNegated ? "on" : "off"}
      disabled={isDisabled}
      {...props}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        update(group.id, (node) => (getIsQueryGroup(node) ? { ...node, not: !node.not } : node))
      }}
      className={className}
    >
      {children ?? labels.not}
    </Button>
  )
}

function QueryBuilderField({
  id,
  "aria-labelledby": ariaLabelledBy,
  className,
  disabled: disabledProp,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { fields, labels, disabled } = useQueryBuilderContext(FIELD_NAME)
  const isDisabled = disabled || disabledProp
  const generatedId = React.useId()
  const triggerId = id ?? generatedId
  const rule = useRuleContext(FIELD_NAME)
  const { update } = useQueryActions(FIELD_NAME)
  const currentField = fields.find((field) => field.value === rule.field)

  return (
    <QueryPicker
      options={fields}
      selectedValues={currentField ? [currentField.value] : []}
      searchPlaceholder={labels.searchFields}
      emptyText={labels.noFields}
      onSelectValue={(value) => {
        const field = fields.find((item) => item.value === value)
        if (!field) return
        update(rule.id, (node) =>
          getIsQueryGroup(node) ? node : setQueryRuleField(node, currentField, field),
        )
      }}
      trigger={
        <Button
          type="button"
          variant="field"
          size="sm"
          aria-label={
            ariaLabelledBy
              ? currentField
                ? currentField.label
                : labels.field
              : currentField
                ? `${labels.field}: ${currentField.label}`
                : labels.field
          }
          aria-labelledby={ariaLabelledBy ? `${ariaLabelledBy} ${triggerId}` : undefined}
          title={currentField?.label}
          id={triggerId}
          data-slot="query-builder-field"
          disabled={isDisabled}
          {...props}
          className={cn(
            "w-28 min-w-0 justify-between gap-1 text-body-sm @max-[28rem]/query-builder:w-auto @max-[28rem]/query-builder:not-in-data-[operator=isBetween]:flex-1 @max-[40rem]/query-builder:in-data-[operator=isBetween]:basis-1/2",
            className,
          )}
        >
          <bdi className={cn("min-w-0 truncate", !currentField && "text-muted-foreground")}>
            {currentField ? currentField.label : labels.field}
          </bdi>
          <IconChevronDown
            data-slot="query-builder-select-icon"
            aria-hidden="true"
            className="size-3.5 shrink-0 text-muted-foreground"
          />
        </Button>
      }
    />
  )
}

function QueryBuilderOperator({
  id,
  "aria-labelledby": ariaLabelledBy,
  className,
  disabled: disabledProp,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { fields, labels, disabled } = useQueryBuilderContext(OPERATOR_NAME)
  const isDisabled = disabled || disabledProp
  const generatedId = React.useId()
  const triggerId = id ?? generatedId
  const rule = useRuleContext(OPERATOR_NAME)
  const { update } = useQueryActions(OPERATOR_NAME)
  const field = fields.find((item) => item.value === rule.field)

  if (!field) return null

  const operators = getQueryOperators(field).map((operator) => ({
    label: labels.operatorLabel(operator, field.type),
    value: operator,
  }))
  const currentLabel = labels.operatorLabel(rule.operator, field.type)

  return (
    <QueryPicker
      options={operators}
      selectedValues={[rule.operator]}
      searchPlaceholder={labels.searchOperators}
      emptyText={labels.noOperators}
      onSelectValue={(next) => {
        const matched = operators.find((item) => item.value === next)
        if (!matched) return
        update(rule.id, (node) =>
          getIsQueryGroup(node) ? node : setQueryRuleOperator(node, field, matched.value),
        )
      }}
      trigger={
        <Button
          type="button"
          variant="field"
          size="sm"
          aria-label={ariaLabelledBy ? currentLabel : `${labels.operator}: ${currentLabel}`}
          aria-labelledby={ariaLabelledBy ? `${ariaLabelledBy} ${triggerId}` : undefined}
          title={currentLabel}
          id={triggerId}
          data-slot="query-builder-operator"
          disabled={isDisabled}
          {...props}
          className={cn(
            "w-28 min-w-0 justify-between gap-1 text-body-sm @max-[28rem]/query-builder:w-auto @max-[28rem]/query-builder:not-in-data-[operator=isBetween]:flex-1 @max-[40rem]/query-builder:in-data-[operator=isBetween]:basis-1/2 @max-[40rem]/query-builder:in-data-[operator=isBetween]:rounded-e-md!",
            className,
          )}
        >
          <bdi className="min-w-0 truncate">{currentLabel}</bdi>
          <IconChevronDown
            data-slot="query-builder-select-icon"
            aria-hidden="true"
            className="size-3.5 shrink-0 text-muted-foreground"
          />
        </Button>
      }
    />
  )
}

function getSelectedValues(value: QueryValue | undefined) {
  if (Array.isArray(value)) return value
  return value ? [value] : []
}

function QueryBuilderValueBadge({ className, ref, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      ref={ref}
      data-slot="query-builder-value-badge"
      className={cn(
        "flex h-5 w-fit max-w-full min-w-0 items-center justify-center gap-1 rounded-sm bg-secondary px-1.5 text-body-sm-medium whitespace-nowrap text-secondary-foreground",
        className,
      )}
      {...props}
    />
  )
}

function QueryBuilderValueList({ options }: { options: QueryFieldOption[] }) {
  const listRef = React.useRef<HTMLSpanElement>(null)
  const itemRefs = React.useRef<(HTMLSpanElement | null)[]>([])
  const labelRefs = React.useRef<(HTMLElement | null)[]>([])
  const countRef = React.useRef<HTMLSpanElement>(null)
  const [visibleCount, setVisibleCount] = React.useState(options.length)

  const optionsKey = options.map((option) => `${option.value}\0${option.label}`).join("\n")

  useIsoLayoutEffect(() => {
    const list = listRef.current
    if (!list) return

    function measure() {
      if (!list) return
      const widths = options.map((_, index) => {
        const item = itemRefs.current[index]
        const label = labelRefs.current[index]
        if (!item) return 0
        if (!label) return item.getBoundingClientRect().width
        return (
          item.getBoundingClientRect().width -
          label.getBoundingClientRect().width +
          label.scrollWidth
        )
      })
      const gap = Number.parseFloat(getComputedStyle(list).columnGap) || 0
      const available = list.getBoundingClientRect().width
      const total = widths.reduce((sum, width) => sum + width + gap, -gap)
      if (total <= available) {
        setVisibleCount(widths.length)
        return
      }
      let used = countRef.current?.getBoundingClientRect().width ?? 24
      let count = 0
      for (const width of widths) {
        if (used + gap + width > available) break
        used += gap + width
        count++
      }
      setVisibleCount(Math.max(1, count))
    }

    measure()
    if (typeof ResizeObserver === "undefined") return
    const observer = new ResizeObserver(measure)
    observer.observe(list)
    return () => observer.disconnect()
  }, [optionsKey])

  const hiddenCount = Math.max(0, options.length - visibleCount)

  return (
    <span
      ref={listRef}
      data-slot="query-builder-value-list"
      className="relative flex min-w-0 flex-1 items-center gap-1 overflow-hidden"
    >
      {options.map(({ label, value }, index) => (
        <span
          key={value}
          ref={(node) => {
            itemRefs.current[index] = node
          }}
          data-slot="query-builder-value-item"
          data-hidden={index >= visibleCount ? "" : undefined}
          className="flex min-w-0 shrink-0 items-center first:shrink data-hidden:invisible data-hidden:absolute"
        >
          <QueryBuilderValueBadge>
            <bdi
              ref={(node) => {
                labelRefs.current[index] = node
              }}
              className="truncate"
            >
              {label}
            </bdi>
          </QueryBuilderValueBadge>
        </span>
      ))}
      {hiddenCount > 0 && (
        <QueryBuilderValueBadge ref={countRef} className="shrink-0 tabular-nums">
          +{hiddenCount}
        </QueryBuilderValueBadge>
      )}
    </span>
  )
}

interface QueryBuilderValueProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "children" | "defaultValue" | "onChange"> {
  display?: "list" | "summary"
  disabled?: boolean
}

const VALUE_CONTROL_CLASS =
  "w-36 min-w-0 @max-[28rem]/query-builder:w-auto @max-[28rem]/query-builder:flex-1 data-[operator=isBetween]:w-auto data-[operator=isBetween]:flex-1 @max-[40rem]/query-builder:data-[operator=isBetween]:first-of-type:rounded-s-md! @max-[40rem]/query-builder:data-[operator=isBetween]:first-of-type:border-s!"

function QueryBuilderValue({
  display = "list",
  id,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  className,
  disabled: disabledProp,
  ...props
}: QueryBuilderValueProps) {
  const { fields, labels, disabled } = useQueryBuilderContext(VALUE_NAME)
  const isDisabled = disabled || disabledProp
  const rule = useRuleContext(VALUE_NAME)
  const { update } = useQueryActions(VALUE_NAME)
  const field = fields.find((item) => item.value === rule.field)
  const generatedId = React.useId()

  if (!field) return null

  const label = ariaLabel ?? field.label
  const onChange = (value: QueryValue) =>
    update(rule.id, (node) => (getIsQueryGroup(node) ? node : { ...node, value }))

  const inputType = field.type === "number" ? "number" : field.type === "date" ? "date" : "text"
  const isNumeric = field.type === "number" || field.type === "date"

  if (rule.operator === "isEmpty" || rule.operator === "isNotEmpty") {
    return (
      <Input
        controlSize="sm"
        aria-hidden="true"
        tabIndex={-1}
        id={id}
        {...props}
        value=""
        readOnly
        data-slot="query-builder-value"
        data-operator={rule.operator}
        className={cn(VALUE_CONTROL_CLASS, "pointer-events-none", className)}
      />
    )
  }

  if (rule.operator === "isBetween") {
    const [start = "", end = ""] = Array.isArray(rule.value) ? rule.value : []
    const fromId = id ?? `${generatedId}-from`
    const toId = `${generatedId}-to`
    return (
      <>
        <Input
          controlSize="sm"
          numeric={isNumeric}
          type={inputType}
          id={fromId}
          placeholder={labels.from}
          aria-label={ariaLabelledBy ? labels.from : `${label} ${labels.from}`}
          aria-labelledby={ariaLabelledBy ? `${ariaLabelledBy} ${fromId}` : undefined}
          {...props}
          data-slot="query-builder-value"
          data-operator={rule.operator}
          value={start}
          onChange={(event) => onChange([event.target.value, end])}
          disabled={isDisabled}
          className={cn(VALUE_CONTROL_CLASS, className)}
        />
        <span className="flex h-7 items-center border-y border-e border-input bg-input-surface px-1.5 text-body-sm text-muted-foreground @max-[40rem]/query-builder:hidden">
          {labels.between}
        </span>
        <Input
          controlSize="sm"
          numeric={isNumeric}
          type={inputType}
          id={toId}
          placeholder={labels.to}
          aria-label={ariaLabelledBy ? labels.to : `${label} ${labels.to}`}
          aria-labelledby={ariaLabelledBy ? `${ariaLabelledBy} ${toId}` : undefined}
          {...props}
          data-slot="query-builder-value"
          data-operator={rule.operator}
          value={end}
          onChange={(event) => onChange([start, event.target.value])}
          disabled={isDisabled}
          className={cn(VALUE_CONTROL_CLASS, className)}
        />
      </>
    )
  }

  if (field.type === "boolean" || field.type === "select" || field.type === "multiSelect") {
    const options =
      field.type === "boolean"
        ? [
            { label: labels.true, value: "true" },
            { label: labels.false, value: "false" },
          ]
        : (field.options ?? [])
    const multiple = getIsQueryRuleMultiple(rule, field)
    const selectedValues = getSelectedValues(rule.value)
    const selected = selectedValues.flatMap((value) =>
      options.filter((option) => option.value === value),
    )
    const selectedLabels = selected.map((option) => option.label).join(", ")
    const triggerId = id ?? generatedId

    return (
      <QueryPicker
        options={options}
        selectedValues={selectedValues}
        multiple={multiple}
        searchPlaceholder={labels.searchValues(field.label)}
        emptyText={labels.noValues}
        clearLabel={labels.clear}
        onClear={() => {
          update(rule.id, (node) =>
            getIsQueryGroup(node) ? node : setQueryRuleValues(node, field, []),
          )
        }}
        onSelectValue={(picked) => {
          const nextValues = multiple
            ? selectedValues.includes(picked)
              ? selectedValues.filter((item) => item !== picked)
              : [...selectedValues, picked]
            : selectedValues[0] === picked
              ? []
              : [picked]
          update(rule.id, (node) =>
            getIsQueryGroup(node) ? node : setQueryRuleValues(node, field, nextValues),
          )
        }}
        trigger={
          <Button
            type="button"
            variant="field"
            size="sm"
            aria-label={
              ariaLabelledBy
                ? selectedLabels || labels.noValue
                : `${label}: ${selectedLabels || labels.noValue}`
            }
            aria-labelledby={ariaLabelledBy ? `${ariaLabelledBy} ${triggerId}` : undefined}
            title={selectedLabels || undefined}
            id={triggerId}
            {...props}
            data-slot="query-builder-value"
            data-operator={rule.operator}
            disabled={isDisabled}
            className={cn(
              "justify-between gap-1 text-body-sm has-data-[slot=query-builder-value-list]:ps-1",
              VALUE_CONTROL_CLASS,
              className,
            )}
          >
            {selected.length > 0 && display === "summary" ? (
              <bdi className="min-w-0 truncate">
                {selected.length > 1 ? labels.selected(selected.length) : selected[0]?.label}
              </bdi>
            ) : selected.length > 0 ? (
              <QueryBuilderValueList options={selected} />
            ) : (
              <bdi className="min-w-0 truncate text-muted-foreground">
                {field.placeholder ?? (multiple ? labels.selectValues : labels.selectValue)}
              </bdi>
            )}
            <IconChevronDown
              data-slot="query-builder-select-icon"
              aria-hidden="true"
              className="size-3.5 shrink-0 text-muted-foreground"
            />
          </Button>
        }
      />
    )
  }

  return (
    <Input
      controlSize="sm"
      numeric={isNumeric}
      type={inputType}
      aria-label={label}
      aria-labelledby={ariaLabelledBy}
      placeholder={field.placeholder ?? labels.enterValue}
      id={id}
      {...props}
      value={typeof rule.value === "string" ? rule.value : ""}
      onChange={(event) => onChange(event.target.value)}
      disabled={isDisabled}
      data-slot="query-builder-value"
      data-operator={rule.operator}
      className={cn(VALUE_CONTROL_CLASS, className)}
    />
  )
}

function getField(fields: QueryField[], value?: string) {
  return value === undefined ? fields[0] : fields.find((field) => field.value === value)
}

interface QueryBuilderAddRuleProps extends React.ComponentProps<typeof Button> {
  field?: string
}

function QueryBuilderAddRule({
  field: fieldProp,
  onClick,
  children,
  className,
  disabled: disabledProp,
  ...props
}: QueryBuilderAddRuleProps) {
  const { fields, labels, disabled } = useQueryBuilderContext(ADD_RULE_NAME)
  const isDisabled = disabled || disabledProp
  const { group } = useGroupContext(ADD_RULE_NAME)
  const { add } = useQueryActions(ADD_RULE_NAME)
  const field = getField(fields, fieldProp)

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      tone="muted"
      data-slot="query-builder-add-rule"
      disabled={isDisabled || !field}
      {...props}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented || !field) return
        add(group.id, createQueryRule(field))
      }}
      className={className}
    >
      {children ?? (
        <>
          <IconPlus aria-hidden="true" />
          {labels.addRule}
        </>
      )}
    </Button>
  )
}

interface QueryBuilderAddGroupProps extends React.ComponentProps<typeof Button> {
  field?: string
}

function QueryBuilderAddGroup({
  field: fieldProp,
  onClick,
  children,
  className,
  disabled: disabledProp,
  ...props
}: QueryBuilderAddGroupProps) {
  const { fields, labels, disabled, maxDepth } = useQueryBuilderContext(ADD_GROUP_NAME)
  const isDisabled = disabled || disabledProp
  const { group, depth } = useGroupContext(ADD_GROUP_NAME)
  const { add } = useQueryActions(ADD_GROUP_NAME)
  const field = getField(fields, fieldProp)

  if (depth >= maxDepth) return null

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      tone="muted"
      data-slot="query-builder-add-group"
      disabled={isDisabled || !field}
      {...props}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented || !field) return
        add(
          group.id,
          createQueryGroup(group.combinator === "and" ? "or" : "and", [createQueryRule(field)]),
        )
      }}
      className={className}
    >
      {children ?? (
        <>
          <IconListDetails aria-hidden="true" />
          {labels.addGroup}
        </>
      )}
    </Button>
  )
}

function QueryBuilderRemove({
  onClick,
  children,
  className,
  disabled: disabledProp,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { disabled, labels } = useQueryBuilderContext(REMOVE_NAME)
  const isDisabled = disabled || disabledProp
  const rule = React.useContext(RuleContext)
  const group = useGroupContext(REMOVE_NAME)
  const { remove } = useQueryActions(REMOVE_NAME)

  const id = rule?.id ?? (group.isRoot ? undefined : group.group.id)
  if (!id) return null

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      tone="muted"
      aria-label={rule ? labels.removeRule : labels.removeGroup}
      data-slot="query-builder-remove"
      disabled={isDisabled}
      {...props}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        remove(id)
      }}
      className={cn(
        "in-data-[slot=button-group]:border-input in-data-[slot=button-group]:bg-input-surface",
        className,
      )}
    >
      {children ?? <IconTrash aria-hidden="true" />}
    </Button>
  )
}

export type {
  FormatQueryOptions,
  FormattedQuery,
  QueryCombinator,
  QueryField,
  QueryFieldOption,
  QueryFieldType,
  QueryGroup,
  QueryNode,
  QueryOperator,
  QueryRule,
  QuerySelection,
  QueryValue,
  SqlDialect,
} from "./query-builder-core"
export {
  addQueryNode,
  createQueryGroup,
  createQueryRule,
  findQueryNode,
  formatQuery,
  getDefaultQueryValue,
  getIsQueryGroup,
  getIsQueryRuleActive,
  getIsQueryRuleMultiple,
  getQueryOperatorLabel,
  getQueryOperators,
  getQuerySelection,
  matchesQuery,
  moveQueryNode,
  QUERY_OPERATORS,
  removeQueryNode,
  setQueryRuleField,
  setQueryRuleOperator,
  setQueryRuleValues,
  setQuerySelection,
  updateQueryNode,
} from "./query-builder-core"
export type {
  QueryBuilderAddGroupProps,
  QueryBuilderAddRuleProps,
  QueryBuilderGroupProps,
  QueryBuilderLabels,
  QueryBuilderProps,
  QueryBuilderRuleListProps,
  QueryBuilderValueProps,
}
export {
  QueryBuilder,
  QueryBuilderAddGroup,
  QueryBuilderAddRule,
  QueryBuilderCombinator,
  QueryBuilderConnector,
  QueryBuilderField,
  QueryBuilderGroup,
  QueryBuilderGroupContent,
  QueryBuilderGroupFooter,
  QueryBuilderGroupHeader,
  QueryBuilderGroupTitle,
  QueryBuilderNegate,
  QueryBuilderOperator,
  QueryBuilderRemove,
  QueryBuilderRule,
  QueryBuilderRuleList,
  QueryBuilderValue,
}
