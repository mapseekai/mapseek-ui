import { expect, it } from "vitest"
import { createEchoTracker } from "./echo-tracker"

it("recognizes out-of-order originals after the content window expires", () => {
  const tracker = createEchoTracker()
  const edits = Array.from({ length: 32 }, (_, id) => [{ id }])
  for (const [revision, value] of edits.entries()) tracker.record(value, revision)
  for (const i of [31, 0, 16, 1, 30]) {
    const value = edits[i]
    expect(tracker.take(value, JSON.stringify(value))).toMatchObject({ revision: i })
    expect(tracker.take(value, JSON.stringify(value))).toBe("replay")
  }
})

it("distinguishes two edits with identical content across an external replacement", () => {
  const tracker = createEchoTracker()
  const first = { n: 1 }
  const second = { n: 1 }
  tracker.record(first, 0)
  tracker.record(second, 1)
  expect(tracker.take(first, '{"n":1}')).toMatchObject({ revision: 0 })
  expect(tracker.take(second, '{"n":1}')).toMatchObject({ revision: 1 })
})

it("treats changed content returned by a normalizing parent as external", () => {
  const tracker = createEchoTracker()
  const value = { n: 1 }
  tracker.record(value, 0)
  value.n = 2
  expect(tracker.take(value, '{"n":2}')).toBeUndefined()
  expect(tracker.take({ n: 1 }, '{"n":1}')).toBe("replay")
})

it.each(["copy", "original"])("acknowledges only once starting with the %s", (first) => {
  const tracker = createEchoTracker()
  const value = [{ name: "draft" }]
  const key = JSON.stringify(value)
  tracker.record(value, 3)
  const copy = structuredClone(value)
  expect(tracker.take(first === "copy" ? copy : value, key)).toMatchObject({ revision: 3 })
  for (const item of [value, copy, structuredClone(value), value]) {
    expect(tracker.take(item, key)).toBe("replay")
  }
  const latest = structuredClone(value)
  tracker.record(latest, 4)
  expect(tracker.take(copy, key)).toBe("replay")
  expect(tracker.take(structuredClone(value), key)).toBe("replay")
  expect(tracker.take(latest, key)).toMatchObject({ revision: 4 })
})

it("matches large clones but bounds content history independently of original lifetimes", () => {
  const tracker = createEchoTracker()
  const values = Array.from({ length: 9 }, (_, id) => ({ text: "字".repeat(70000), id }))
  for (const [id, item] of values.entries()) tracker.record(item, id)
  const [first, second] = values
  expect(tracker.take({ ...first }, JSON.stringify(first))).toBeUndefined()
  expect(tracker.take({ ...second }, JSON.stringify(second))).toMatchObject({ revision: 1 })
  expect(tracker.take(first, JSON.stringify(first))).toMatchObject({ revision: 0 })
  expect(tracker.take(second, JSON.stringify(second))).toBe("replay")
})

it("rejects mutations after eviction without consuming an unrelated matching edit", () => {
  const tracker = createEchoTracker()
  const value = { text: "a".repeat(70000), id: 0 }
  tracker.record(value, 0)
  for (let id = 1; id <= 9; id++) tracker.record({ ...value, id }, id)
  value.id = 9
  expect(tracker.take(value, JSON.stringify(value))).toBeUndefined()
  expect(tracker.take({ ...value }, JSON.stringify(value))).toMatchObject({ revision: 9 })
})

it("consumes primitive acknowledgements once and evicts older distinct content", () => {
  const tracker = createEchoTracker()
  for (let i = 0; i < 9; i++) tracker.record(i, i)
  expect(tracker.take(0, "0")).toBeUndefined()
  expect(tracker.take(1, "1")).toMatchObject({ revision: 1 })
  expect(tracker.take(1, "1")).toBeUndefined()
  tracker.record(null, 10)
  expect(tracker.take(null, "null")).toMatchObject({ revision: 10 })
})

it.each(["original", "copy"])(
  "retains replay protection after an acknowledged %s changes",
  (kind) => {
    const tracker = createEchoTracker()
    const original = { n: 1 }
    const copy = kind === "original" ? original : { ...original }
    tracker.record(original, 0)
    expect(tracker.take(copy, '{"n":1}')).toMatchObject({ revision: 0 })
    copy.n = 2
    expect(tracker.take(copy, '{"n":2}')).toBeUndefined()
    expect(tracker.take({ n: 1 }, '{"n":1}')).toBe("replay")
  },
)

it("compares same-length documents across the previous fingerprint threshold exactly", () => {
  const tracker = createEchoTracker()
  for (const size of [8191, 8192, 8193, 70000]) {
    const prefix = "字".repeat(size - 12)
    const value = { text: `${prefix}a` }
    const changed = { text: `${prefix}b` }
    tracker.record(value, size)
    expect(tracker.take(changed, JSON.stringify(changed))).toBeUndefined()
    expect(tracker.take({ ...value }, JSON.stringify(value))).toMatchObject({ revision: size })
  }
})

it("keeps a previously recognized copy after eviction but treats an unknown copy as external", () => {
  const tracker = createEchoTracker()
  const value = { id: 0 }
  const copy = { ...value }
  tracker.record(value, 0)
  expect(tracker.take(copy, '{"id":0}')).toMatchObject({ revision: 0 })
  for (let id = 1; id <= 8; id++) tracker.record({ id }, id)
  expect(tracker.take(copy, '{"id":0}')).toBe("replay")
  expect(tracker.take({ ...copy }, '{"id":0}')).toBeUndefined()
  copy.id = 1
  expect(tracker.take(copy, '{"id":1}')).toBeUndefined()
  expect(tracker.take({ id: 1 }, '{"id":1}')).toMatchObject({ revision: 1 })
})

it("cannot assign a repeated primitive to the newest external revision", () => {
  const tracker = createEchoTracker()
  tracker.record(1, 0)
  tracker.record(1, 1)
  expect(tracker.take(1, "1")).toBe("replay")
})

it("matches exact JSON across inserts, deletions and split UTF-16 pairs", () => {
  const tracker = createEchoTracker()
  const prefix = "a".repeat(8191 - '{"text":"'.length)
  const suffix = "中".repeat(24000)
  const edits = ["", "a", "bc", "", "abcdef", "c", "d"].map((middle, index) => ({
    text: `${prefix}😀${middle}${suffix}${index}`,
  }))
  for (const [i, value] of edits.entries()) tracker.record(value, i)
  for (const i of [6, 1, 5, 3, 2, 4, 0]) {
    const copy = { ...edits[i] }
    const changed = { text: copy.text.replace("😀", "😁") }
    expect(tracker.take(changed, JSON.stringify(changed))).toBeUndefined()
    expect(tracker.take(copy, JSON.stringify(copy))).toMatchObject({ revision: i })
    expect(tracker.take(edits[i], JSON.stringify(edits[i]))).toBe("replay")
  }
})

it("preserves exact older identities across many single-character edits and full replacements", () => {
  const tracker = createEchoTracker()
  const text = "x".repeat(40000)
  const history = Array.from({ length: 96 }, (_, i) => ({
    text: `${"a".repeat(i)}${text}${"z".repeat(i)}`,
  }))
  for (const [i, value] of history.entries()) tracker.record(value, i)
  tracker.record({ text: "y".repeat(40000) }, 96)
  for (const i of [0, 95, 32, 63]) {
    const original = history[i]
    expect(tracker.take(original, JSON.stringify(original))).toMatchObject({ revision: i })
  }
  const mutated = history[1]
  mutated.text = mutated.text.replace("x", "y")
  expect(tracker.take(mutated, JSON.stringify(mutated))).toBeUndefined()
})

it("isolates identical large edits and their acknowledgements between editors", () => {
  const first = createEchoTracker()
  const second = createEchoTracker()
  const value = { data: "a".repeat(100000) }
  const key = JSON.stringify(value)
  first.record(value, 1)
  expect(second.take(value, key)).toBeUndefined()
  second.record(value, 2)
  expect(first.take({ ...value }, key)).toMatchObject({ revision: 1 })
  expect(second.take(value, key)).toMatchObject({ revision: 2 })
  expect(first.take(value, key)).toBe("replay")
})

it("distinguishes long common prefixes when switching from replacements to local edits", () => {
  const tracker = createEchoTracker()
  const values = Array.from({ length: 10 }, (_, i) => ({
    text: String.fromCharCode(65 + i).repeat(100000),
  }))
  for (const [i, value] of values.entries()) tracker.record(value, i)
  const prefix = values[9].text
  const edits = Array.from({ length: 8 }, (_, i) => ({ text: `${prefix}${i}` }))
  for (const [i, value] of edits.entries()) tracker.record(value, 10 + i)
  for (const i of [7, 0, 3, 6, 1, 4, 2, 5]) {
    const edit = edits[i]
    expect(tracker.take({ ...edit }, JSON.stringify(edit))).toMatchObject({ revision: 10 + i })
  }
  const last = values[9]
  expect(tracker.take({ ...last }, JSON.stringify(last))).toBeUndefined()
  expect(tracker.take(last, JSON.stringify(last))).toMatchObject({ revision: 9 })
})

it("keeps exact history across repeated seam insertions and deletions", () => {
  const tracker = createEchoTracker()
  const seam = 8192 - '{"text":"'.length
  const base = `${"x".repeat(seam - 1)}😀${"中".repeat(20000)}`
  let text = base
  const retained = []
  for (let i = 0; i < 512; i++) {
    const at = seam - 1 + (Math.floor(i / 2) % 3)
    text = i % 2 ? text.slice(0, at) + text.slice(at + 1) : `${text.slice(0, at)}Z${text.slice(at)}`
    const value = { text, i }
    tracker.record(value, i)
    if (i % 31 === 0) retained.push(value)
    if (i % 2) expect(text).toBe(base)
  }
  for (const value of retained) {
    expect(tracker.take(value, JSON.stringify(value))).toMatchObject({ revision: value.i })
  }
})

it("keeps a normalized identity external even when it matches another pending edit", () => {
  const tracker = createEchoTracker()
  const first = { id: 1 }
  const other = { id: 9 }
  tracker.record(first, 0)
  tracker.record(other, 0)
  first.id = 9
  expect(tracker.take(first, '{"id":9}')).toBeUndefined()
  expect(tracker.take(first, '{"id":9}')).toBeUndefined()
  expect(tracker.take(other, '{"id":9}')).toMatchObject({ revision: 0 })
})
