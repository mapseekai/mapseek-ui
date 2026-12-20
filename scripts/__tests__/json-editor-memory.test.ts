import { execFileSync } from "node:child_process"
import { expect, it } from "vitest"

it.each(["prefix", "both ends", "insert"])(
  "shares unchanged JSON across live history after editing %s",
  (mode) => {
    // A separate heap keeps unrelated test allocations out of the GC comparison.
    const result = execFileSync(
      process.execPath,
      [
        "--expose-gc",
        "--import",
        "tsx",
        "--input-type=module",
        "--eval",
        `
        import { createEchoTracker } from "./registry/blocks/json-editor/echo-tracker.ts"
        const body = "abcdefghijk".repeat(48000)
        const mode = process.argv[1]
        const history = Array.from({ length: 32 }, (_, id) => ({
          id: mode === "insert" ? "x".repeat(id) : 100 + id,
          body,
          tail: mode === "both ends" ? 100 + id : 0,
        }))
        const tracker = createEchoTracker()
        const heap = () => {
          global.gc()
          global.gc()
          return process.memoryUsage().heapUsed
        }
        tracker.record({ body: "y".repeat(body.length) }, 0)
        JSON.stringify(history[0])
        const before = heap()
        for (const value of history) tracker.record(value, 1)
        const retained = heap() - before
        for (const value of history) {
          if (tracker.take(value, JSON.stringify(value))?.revision !== 1) throw Error("lost echo")
        }
        console.log(retained)
      `,
        mode,
      ],
      { encoding: "utf8" },
    )

    // Allow generous VM overhead, but reject retaining 32 full 512 KiB snapshots.
    expect(Number(result)).toBeLessThan(8 * 1024 * 1024)
  },
)
