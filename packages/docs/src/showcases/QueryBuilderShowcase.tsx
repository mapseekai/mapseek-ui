import { useMemo, useState } from "react"
import { Badge } from "@/registry/ui/badge"
import { ButtonGroup } from "@/registry/ui/button-group"
import {
  formatQuery,
  matchesQuery,
  QueryBuilder,
  QueryBuilderAddGroup,
  QueryBuilderAddRule,
  QueryBuilderConnector,
  QueryBuilderField,
  QueryBuilderGroup,
  QueryBuilderGroupContent,
  QueryBuilderGroupFooter,
  QueryBuilderGroupHeader,
  QueryBuilderGroupTitle,
  type QueryBuilderLabels,
  QueryBuilderNegate,
  QueryBuilderOperator,
  QueryBuilderRemove,
  QueryBuilderRule,
  QueryBuilderRuleList,
  QueryBuilderValue,
  type QueryField,
  type QueryFieldType,
  type QueryGroup,
  type QueryOperator,
  type SqlDialect,
} from "@/registry/ui/query-builder"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/ui/select"
import type { LocalizedDemoProps } from "./types"

const ZH_OPERATORS: Record<QueryOperator, string> = {
  iLike: "包含",
  notILike: "不包含",
  eq: "等于",
  ne: "不等于",
  lt: "小于",
  lte: "小于等于",
  gt: "大于",
  gte: "大于等于",
  isBetween: "介于",
  inArray: "属于任意",
  notInArray: "不属于",
  isEmpty: "为空",
  isNotEmpty: "不为空",
}

const ZH_DATE_OPERATORS: Partial<Record<QueryOperator, string>> = {
  lt: "早于",
  lte: "不晚于",
  gt: "晚于",
  gte: "不早于",
}

const ZH_LABELS: Partial<QueryBuilderLabels> = {
  where: "当",
  and: "且",
  or: "或",
  all: "全部",
  any: "任一",
  not: "取反",
  combinator: "组合方式",
  matchAll: "满足以下全部条件",
  matchAny: "满足以下任一条件",
  matchNotAll: "不同时满足以下全部条件",
  matchNone: "以下条件均不满足",
  field: "字段",
  searchFields: "搜索字段...",
  noFields: "未找到字段",
  operator: "操作符",
  operatorLabel: (operator: QueryOperator, type?: QueryFieldType) =>
    (type === "date" ? ZH_DATE_OPERATORS[operator] : undefined) ?? ZH_OPERATORS[operator],
  searchOperators: "搜索操作符...",
  noOperators: "未找到操作符",
  enterValue: "输入值",
  selectValue: "选择值",
  selectValues: "选择多个值",
  searchValues: (field: string) => `搜索${field}...`,
  selected: (count: number) => `已选 ${count} 项`,
  noValue: "未选择",
  noValues: "无匹配选项",
  clear: "清除",
  between: "至",
  from: "起始",
  to: "结束",
  true: "是",
  false: "否",
  addRule: "添加条件",
  addGroup: "添加分组",
  removeRule: "移除条件",
  removeGroup: "移除分组",
}

interface ParcelRow extends Record<string, unknown> {
  id: string
  name: string
  landuse: string
  area: number
  protected: boolean
  surveyedAt: string
}

const PARCELS: ParcelRow[] = [
  {
    id: "P-101",
    name: "北山林地",
    landuse: "forest",
    area: 480,
    protected: true,
    surveyedAt: "2025-06-12",
  },
  {
    id: "P-102",
    name: "西河湿地",
    landuse: "water",
    area: 310,
    protected: true,
    surveyedAt: "2025-08-03",
  },
  {
    id: "P-103",
    name: "高新产业园",
    landuse: "urban",
    area: 220,
    protected: false,
    surveyedAt: "2025-04-19",
  },
  {
    id: "P-104",
    name: "南坡林场",
    landuse: "forest",
    area: 95,
    protected: false,
    surveyedAt: "2024-11-20",
  },
]

const PARCELS_EN: ParcelRow[] = [
  {
    id: "P-101",
    name: "North Ridge Timberland",
    landuse: "forest",
    area: 480,
    protected: true,
    surveyedAt: "2025-06-12",
  },
  {
    id: "P-102",
    name: "West River Wetland",
    landuse: "water",
    area: 310,
    protected: true,
    surveyedAt: "2025-08-03",
  },
  {
    id: "P-103",
    name: "Innovation District",
    landuse: "urban",
    area: 220,
    protected: false,
    surveyedAt: "2025-04-19",
  },
  {
    id: "P-104",
    name: "South Slope Woodland",
    landuse: "forest",
    area: 95,
    protected: false,
    surveyedAt: "2024-11-20",
  },
]

function getFields(isChinese: boolean): QueryField[] {
  return [
    {
      value: "landuse",
      label: isChinese ? "地类" : "Land use",
      type: "select",
      options: [
        { value: "forest", label: isChinese ? "林地" : "Forest" },
        { value: "water", label: isChinese ? "水域" : "Water" },
        { value: "urban", label: isChinese ? "建设用地" : "Urban" },
      ],
    },
    { value: "area", label: isChinese ? "面积 (公顷)" : "Area (ha)", type: "number" },
    { value: "name", label: isChinese ? "地块名称" : "Name", type: "text" },
    { value: "protected", label: isChinese ? "生态保护" : "Protected", type: "boolean" },
    {
      value: "surveyedAt",
      label: isChinese ? "调查日期" : "Survey date",
      type: "date",
      column: "surveyed_at",
    },
  ]
}

const INITIAL_OVERVIEW_QUERY: QueryGroup = {
  id: "root",
  combinator: "and",
  rules: [
    { id: "r-1", field: "landuse", operator: "inArray", value: ["forest", "water"] },
    {
      id: "g-1",
      combinator: "or",
      rules: [
        { id: "r-2", field: "area", operator: "gte", value: "200" },
        { id: "r-3", field: "protected", operator: "eq", value: "true" },
      ],
    },
  ],
}

export function QueryBuilderOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const isChinese = locale === "zh-CN"
  const fields = useMemo(() => getFields(isChinese), [isChinese])
  const rows = isChinese ? PARCELS : PARCELS_EN
  const [query, setQuery] = useState<QueryGroup>(INITIAL_OVERVIEW_QUERY)

  const matched = useMemo(
    () => rows.filter((row) => matchesQuery(row, query, fields)),
    [rows, query, fields],
  )

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <QueryBuilder
        fields={fields}
        value={query}
        onValueChange={setQuery}
        labels={isChinese ? ZH_LABELS : undefined}
      >
        <QueryBuilderGroup>
          <QueryBuilderConnector />
          <QueryBuilderGroupContent>
            <QueryBuilderGroupHeader className="data-[depth=0]:hidden">
              <QueryBuilderGroupTitle />
              <QueryBuilderNegate />
              <QueryBuilderAddRule />
              <QueryBuilderAddGroup />
              <QueryBuilderRemove />
            </QueryBuilderGroupHeader>
            <QueryBuilderRuleList>
              <QueryBuilderRule>
                <QueryBuilderConnector />
                <ButtonGroup>
                  <QueryBuilderField />
                  <QueryBuilderOperator />
                  <QueryBuilderValue />
                </ButtonGroup>
                <QueryBuilderRemove />
              </QueryBuilderRule>
            </QueryBuilderRuleList>
            <QueryBuilderGroupFooter className="not-data-[depth=0]:hidden">
              <QueryBuilderAddRule />
              <QueryBuilderAddGroup />
            </QueryBuilderGroupFooter>
          </QueryBuilderGroupContent>
        </QueryBuilderGroup>
      </QueryBuilder>

      <div className="rounded-md border border-border bg-muted/30 p-3">
        <div className="mb-2 flex items-center justify-between gap-2 text-body-sm text-muted-foreground">
          <span>{isChinese ? "匹配要素预览" : "Matched features"}</span>
          <Badge variant="secondary">
            <span className="tabular-nums">
              {matched.length} / {rows.length}
            </span>
          </Badge>
        </div>
        {matched.length === 0 ? (
          <p className="text-body-sm text-muted-foreground">
            {isChinese ? "当前条件下无匹配地块。" : "No parcels match the current query."}
          </p>
        ) : (
          <ul className="m-0 flex list-none flex-col gap-1 p-0">
            {matched.map((row) => (
              <li
                key={row.id}
                className="flex items-center justify-between gap-2 rounded-sm bg-card px-2.5 py-1.5 text-body-sm"
              >
                <span className="min-w-0 truncate font-medium text-foreground">
                  <span className="me-2 font-mono text-muted-foreground">{row.id}</span>
                  {row.name}
                </span>
                <span className="shrink-0 font-mono text-muted-foreground tabular-nums">
                  {row.area} ha
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

const INITIAL_SQL_QUERY: QueryGroup = {
  id: "sql-root",
  combinator: "and",
  rules: [
    { id: "s-1", field: "area", operator: "isBetween", value: ["100", "500"] },
    {
      id: "s-g1",
      combinator: "or",
      not: true,
      rules: [
        { id: "s-2", field: "landuse", operator: "eq", value: "urban" },
        { id: "s-3", field: "surveyedAt", operator: "lt", value: "2025-01-01" },
      ],
    },
  ],
}

export function QueryBuilderSqlDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const isChinese = locale === "zh-CN"
  const fields = useMemo(() => getFields(isChinese), [isChinese])
  const [dialect, setDialect] = useState<SqlDialect>("postgres")
  const [query, setQuery] = useState<QueryGroup>(INITIAL_SQL_QUERY)

  const formatted = useMemo(() => formatQuery(query, fields, { dialect }), [query, fields, dialect])

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-body-sm-medium text-muted-foreground">
          {isChinese ? "SQL 方言" : "SQL dialect"}
        </span>
        <Select<SqlDialect>
          items={[
            { value: "postgres", label: "PostgreSQL" },
            { value: "mysql", label: "MySQL" },
            { value: "sqlite", label: "SQLite" },
          ]}
          value={dialect}
          onValueChange={(next) => {
            if (next) setDialect(next)
          }}
        >
          <SelectTrigger
            size="sm"
            width="content"
            aria-label={isChinese ? "SQL 方言" : "SQL dialect"}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="postgres">PostgreSQL</SelectItem>
            <SelectItem value="mysql">MySQL</SelectItem>
            <SelectItem value="sqlite">SQLite</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <QueryBuilder
        fields={fields}
        value={query}
        onValueChange={setQuery}
        labels={isChinese ? ZH_LABELS : undefined}
      >
        <QueryBuilderGroup>
          <QueryBuilderConnector />
          <QueryBuilderGroupContent>
            <QueryBuilderGroupHeader className="data-[depth=0]:hidden">
              <QueryBuilderGroupTitle />
              <QueryBuilderNegate />
              <QueryBuilderAddRule />
              <QueryBuilderAddGroup />
              <QueryBuilderRemove />
            </QueryBuilderGroupHeader>
            <QueryBuilderRuleList>
              <QueryBuilderRule>
                <QueryBuilderConnector />
                <ButtonGroup>
                  <QueryBuilderField />
                  <QueryBuilderOperator />
                  <QueryBuilderValue />
                </ButtonGroup>
                <QueryBuilderRemove />
              </QueryBuilderRule>
            </QueryBuilderRuleList>
            <QueryBuilderGroupFooter className="not-data-[depth=0]:hidden">
              <QueryBuilderAddRule />
              <QueryBuilderAddGroup />
            </QueryBuilderGroupFooter>
          </QueryBuilderGroupContent>
        </QueryBuilderGroup>
      </QueryBuilder>

      <div className="rounded-md border border-border bg-muted/30 p-3 font-mono text-body-sm">
        <div className="text-foreground break-all">
          {formatted.sql
            ? `WHERE ${formatted.sql}`
            : isChinese
              ? "-- 无有效条件"
              : "-- Empty query"}
        </div>
        <div className="mt-1.5 text-muted-foreground">
          params: {JSON.stringify(formatted.params)}
        </div>
      </div>
    </div>
  )
}
