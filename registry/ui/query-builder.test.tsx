import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"

import { ButtonGroup } from "./button-group"
import {
  addQueryNode,
  createQueryGroup,
  createQueryRule,
  formatQuery,
  matchesQuery,
  moveQueryNode,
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
  type QueryField,
  type QueryGroup,
  removeQueryNode,
  setQueryRuleField,
  setQueryRuleOperator,
  setQueryRuleValues,
} from "./query-builder"

const NAME_FIELD: QueryField = { value: "name", label: "Name", type: "text" }
const AREA_FIELD: QueryField = {
  value: "area",
  label: "Area",
  type: "number",
  column: "parcel_area",
}
const LANDUSE_FIELD: QueryField = {
  value: "landuse",
  label: "Land Use",
  type: "select",
  options: [
    { value: "forest", label: "Forest" },
    { value: "water", label: "Water" },
    { value: "urban", label: "Urban" },
  ],
}

const FIELDS: QueryField[] = [
  NAME_FIELD,
  AREA_FIELD,
  { value: "surveyedAt", label: "Surveyed", type: "date", column: "surveyed_at" },
  { value: "protected", label: "Protected", type: "boolean" },
  LANDUSE_FIELD,
]

describe("query-builder core", () => {
  it("switches select operators automatically between single and multiple values", () => {
    const initial = createQueryRule(LANDUSE_FIELD)
    expect(initial.operator).toBe("eq")

    const multi = setQueryRuleValues(initial, LANDUSE_FIELD, ["forest", "water"])
    expect(multi.operator).toBe("inArray")
    expect(multi.value).toEqual(["forest", "water"])

    const single = setQueryRuleValues(multi, LANDUSE_FIELD, ["forest"])
    expect(single.operator).toBe("eq")
    expect(single.value).toBe("forest")
  })

  it("preserves compatible values on operator and field changes", () => {
    const rule = { id: "r1", field: "name", operator: "iLike" as const, value: "park" }

    const changedOp = setQueryRuleOperator(rule, NAME_FIELD, "eq")
    expect(changedOp.value).toBe("park")

    const emptyOp = setQueryRuleOperator(changedOp, NAME_FIELD, "isEmpty")
    expect(emptyOp.value).toBeUndefined()

    const switchedField = setQueryRuleField(rule, NAME_FIELD, AREA_FIELD)
    expect(switchedField.id).toBe("r1")
    expect(switchedField.field).toBe("area")
    expect(switchedField.operator).toBe("eq")
  })

  it("adds, moves, and removes nodes while preventing cycles", () => {
    const nested: QueryGroup = {
      id: "g1",
      combinator: "or",
      rules: [{ id: "r2", field: "area", operator: "gte", value: "100" }],
    }
    let root: QueryGroup = {
      id: "root",
      combinator: "and",
      rules: [{ id: "r1", field: "name", operator: "iLike", value: "north" }],
    }

    root = addQueryNode(root, "root", nested)
    expect(root.rules).toHaveLength(2)

    const unchanged = moveQueryNode(root, "g1", "g1", 0)
    expect(unchanged).toBe(root)

    const moved = moveQueryNode(root, "r1", "g1", 1)
    expect(moved.rules).toHaveLength(1)

    const removed = removeQueryNode(moved, "r1")
    const groupAfter = removed.rules[0] as QueryGroup
    expect(groupAfter.rules).toHaveLength(1)
  })

  it("evaluates nested groups, negation, ranges, dates, and skips incomplete rules", () => {
    const query: QueryGroup = {
      id: "root",
      combinator: "and",
      rules: [
        { id: "r1", field: "landuse", operator: "inArray", value: ["forest", "water"] },
        { id: "r-empty", field: "name", operator: "iLike", value: "" },
        {
          id: "g1",
          combinator: "or",
          not: true,
          rules: [
            { id: "r2", field: "area", operator: "isBetween", value: ["10", "50"] },
            { id: "r3", field: "surveyedAt", operator: "lt", value: "2024-01-01" },
          ],
        },
      ],
    }

    expect(
      matchesQuery(
        { landuse: "forest", area: 120, surveyedAt: "2025-05-12", name: "Pine Ridge" },
        query,
        FIELDS,
      ),
    ).toBe(true)

    expect(
      matchesQuery(
        { landuse: "forest", area: 25, surveyedAt: "2025-05-12", name: "Small Grove" },
        query,
        FIELDS,
      ),
    ).toBe(false)

    expect(
      matchesQuery(
        { landuse: "urban", area: 200, surveyedAt: "2025-05-12", name: "Downtown" },
        query,
        FIELDS,
      ),
    ).toBe(false)
  })

  it("formats parameterized SQL across dialects with identifier quoting and LIKE escaping", () => {
    const query: QueryGroup = {
      id: "root",
      combinator: "and",
      rules: [
        { id: "r1", field: "name", operator: "iLike", value: "50%_park" },
        {
          id: "g1",
          combinator: "or",
          not: true,
          rules: [
            { id: "r2", field: "area", operator: "isBetween", value: ["100", "500"] },
            { id: "r3", field: "protected", operator: "eq", value: "true" },
          ],
        },
      ],
    }

    const pg = formatQuery(query, FIELDS, { dialect: "postgres" })
    expect(pg.sql).toBe(
      `"name" ILIKE $1 ESCAPE '!' AND (NOT (("parcel_area" >= $2 AND "parcel_area" <= $3) OR "protected" = $4))`,
    )
    expect(pg.params).toEqual(["%50!%!_park%", 100, 500, true])

    const mysql = formatQuery(query, FIELDS, { dialect: "mysql" })
    expect(mysql.sql).toContain("LOWER(`name`) LIKE LOWER(?) ESCAPE '!'")
    expect(mysql.sql).toContain("`parcel_area` >= ?")
    expect(mysql.params).toEqual(["%50!%!_park%", 100, 500, true])
  })
})

describe("QueryBuilder component", () => {
  it("renders nested rules, connectors, negation state, and respects maxDepth", () => {
    const query: QueryGroup = {
      id: "root",
      combinator: "and",
      rules: [
        { id: "r1", field: "landuse", operator: "eq", value: "forest" },
        { id: "r2", field: "area", operator: "gte", value: "100" },
        {
          id: "g1",
          combinator: "or",
          not: true,
          rules: [{ id: "r3", field: "name", operator: "iLike", value: "river" }],
        },
      ],
    }

    const html = renderToStaticMarkup(
      <QueryBuilder
        fields={FIELDS}
        value={query}
        maxDepth={1}
        labels={{
          where: "当",
          and: "且",
          or: "或",
          not: "取反",
          addRule: "添加条件",
          addGroup: "添加分组",
        }}
      >
        <QueryBuilderGroup>
          <QueryBuilderConnector />
          <QueryBuilderGroupContent>
            <QueryBuilderGroupHeader>
              <QueryBuilderCombinator />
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
            <QueryBuilderGroupFooter>
              <QueryBuilderAddRule />
              <QueryBuilderAddGroup />
            </QueryBuilderGroupFooter>
          </QueryBuilderGroupContent>
        </QueryBuilderGroup>
      </QueryBuilder>,
    )

    expect(html).toContain('data-slot="query-builder"')
    expect(html).toContain('data-slot="query-builder-group"')
    expect(html).toContain('data-depth="0"')
    expect(html).toContain('data-depth="1"')
    expect(html).toContain('data-not=""')
    expect(html).toContain('aria-pressed="true"')
    expect(html).toContain(">当<")
    expect(html).toContain("添加条件")
    expect(html).toContain("取反")
    // At depth 1 with maxDepth=1, QueryBuilderAddGroup returns null in the nested group
    expect(html.match(/data-slot="query-builder-add-group"/g)).toHaveLength(2)
  })

  it("renders empty query without crashing", () => {
    const html = renderToStaticMarkup(
      <QueryBuilder fields={FIELDS} defaultValue={createQueryGroup()}>
        <QueryBuilderGroup>
          <QueryBuilderGroupContent>
            <QueryBuilderRuleList>
              <QueryBuilderRule>
                <QueryBuilderField />
              </QueryBuilderRule>
            </QueryBuilderRuleList>
            <QueryBuilderGroupFooter>
              <QueryBuilderAddRule />
            </QueryBuilderGroupFooter>
          </QueryBuilderGroupContent>
        </QueryBuilderGroup>
      </QueryBuilder>,
    )

    expect(html).toContain('data-slot="query-builder"')
    expect(html).toContain('data-slot="query-builder-add-rule"')
  })
})
