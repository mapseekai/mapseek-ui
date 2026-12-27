"use client"

import { Button } from "@registry/ui/button"
import { Input } from "@registry/ui/input"
import { IconArrowUpRight } from "@tabler/icons-react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useId, useMemo, useState } from "react"
import {
  getRegistryDocItems,
  REGISTRY_GROUP_META,
  REGISTRY_GROUP_ORDER,
  type RegistryDocItem,
  type RegistryGroupId,
} from "../RegistryItem/registry-data"
import styles from "./styles.module.css"

export type ComponentIndexProps = {
  readonly category: RegistryDocItem["category"]
  readonly searchLabel: string
  readonly searchPlaceholder: string
  readonly emptyLabel: string
}

function normalize(value: string): string {
  return value.toLocaleLowerCase("en").replace(/[^\p{L}\p{N}]/gu, "")
}

function matchesQuery(item: RegistryDocItem, query: string): boolean {
  if (!query) return true
  return [item.title, item.name, item.descriptionZh, item.descriptionEn].some((value) =>
    normalize(value).includes(query),
  )
}

function hrefForItem(category: RegistryDocItem["category"], name: string, locale: "en" | "zh-CN") {
  const prefix = locale === "zh-CN" ? "/zh-CN" : ""
  const section = category === "block" ? "blocks" : "components"
  return `${prefix}/${section}/${name}`
}

export function ComponentIndex({
  category,
  searchLabel,
  searchPlaceholder,
  emptyLabel,
}: ComponentIndexProps) {
  const params = useParams()
  const searchId = useId()
  const segs = (params.slug as string[] | undefined) ?? []
  const locale = segs[0] === "zh-CN" ? "zh-CN" : "en"
  const [query, setQuery] = useState("")
  const [activeGroup, setActiveGroup] = useState<"all" | RegistryGroupId>("all")
  const normalizedQuery = normalize(query)

  const allItems = useMemo(() => getRegistryDocItems(category), [category])
  const groups = REGISTRY_GROUP_ORDER[category]

  const groupCounts = useMemo(() => {
    const counts = new Map<RegistryGroupId, number>()
    for (const item of allItems) {
      counts.set(item.group, (counts.get(item.group) ?? 0) + 1)
    }
    return counts
  }, [allItems])

  const items = useMemo(
    () =>
      allItems.filter(
        (item) =>
          (activeGroup === "all" || item.group === activeGroup) &&
          matchesQuery(item, normalizedQuery),
      ),
    [allItems, activeGroup, normalizedQuery],
  )

  const allLabel = locale === "en" ? "All" : "全部"

  return (
    <section className={styles.index} data-component-index={category}>
      <div className={styles.controls}>
        <div className={styles.filterRow} role="tablist" aria-label={searchLabel}>
          <Button
            type="button"
            variant="plain"
            size="content"
            role="tab"
            aria-selected={activeGroup === "all"}
            data-active={activeGroup === "all"}
            className={styles.filterChip}
            onClick={() => setActiveGroup("all")}
          >
            <span>{allLabel}</span>
            <span className={styles.chipCount}>{allItems.length}</span>
          </Button>
          {groups.map((group) => {
            const count = groupCounts.get(group.id) ?? 0
            if (count === 0) return null
            const selected = activeGroup === group.id
            return (
              <Button
                key={group.id}
                type="button"
                variant="plain"
                size="content"
                role="tab"
                aria-selected={selected}
                data-active={selected}
                className={styles.filterChip}
                onClick={() => setActiveGroup(group.id)}
              >
                <span>{locale === "en" ? group.labelEn : group.labelZh}</span>
                <span className={styles.chipCount}>{count}</span>
              </Button>
            )
          })}
        </div>

        <div className={styles.searchBar}>
          <label className={styles.searchLabel} htmlFor={searchId}>
            <span>{searchLabel}</span>
            <Input
              id={searchId}
              className={styles.searchInput}
              type="search"
              placeholder={searchPlaceholder}
              value={query}
              onChange={(event) => setQuery(event.currentTarget.value)}
            />
          </label>
          <span className={styles.resultCount}>
            {items.length} / {allItems.length}
          </span>
        </div>
      </div>

      {items.length > 0 ? (
        <ul className={styles.grid}>
          {items.map((item) => {
            const groupMeta = REGISTRY_GROUP_META[item.group]
            return (
              <li className={styles.item} key={item.name}>
                <Link
                  className={styles.card}
                  data-component-card={item.name}
                  href={hrefForItem(category, item.name, locale)}
                >
                  <div className={styles.cardTop}>
                    <span className={styles.groupBadge}>
                      {locale === "en" ? groupMeta.labelEn : groupMeta.labelZh}
                    </span>
                    <IconArrowUpRight size={15} className={styles.arrow} aria-hidden="true" />
                  </div>
                  <span className={styles.title}>{item.title}</span>
                  <span className={styles.description}>
                    {locale === "en" ? item.descriptionEn : item.descriptionZh}
                  </span>
                  <code className={styles.command}>@mapseek/{item.name}</code>
                </Link>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className={styles.empty}>{emptyLabel}</p>
      )}
    </section>
  )
}
