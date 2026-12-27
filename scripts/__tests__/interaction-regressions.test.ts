import { once } from "node:events"
import { mkdtemp, rm } from "node:fs/promises"
import { createServer as createHttpServer, type Server } from "node:http"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { fileURLToPath } from "node:url"
import { type Browser, expect as browserExpect, chromium, type Page } from "@playwright/test"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { createElement } from "react"
import { renderToString } from "react-dom/server"
import { createServer, type ViteDevServer } from "vite"
import { afterAll, afterEach, beforeAll, beforeEach, expect, it } from "vitest"
import { BranchFixture } from "./branch-hydration.fixture"

const redoShortcut = process.platform === "darwin" ? "Meta+Shift+z" : "Control+y"

let server: ViteDevServer
let httpServer: Server
let browser: Browser
let page: Page
let baseUrl: string
let errors: string[]
let cacheDir: string

beforeAll(async () => {
  cacheDir = await mkdtemp(join(tmpdir(), "mapseek-interaction-tests-"))
  httpServer = createHttpServer()
  const repoRoot = fileURLToPath(new URL("../../", import.meta.url))
  server = await createServer({
    configFile: false,
    root: repoRoot,
    cacheDir,
    appType: "custom",
    plugins: [
      react(),
      tailwindcss(),
      {
        name: "interaction-test-page",
        configureServer(vite) {
          vite.middlewares.use("/interaction-test", async (request, response) => {
            const params = new URL(request.url ?? "/", "http://localhost").searchParams
            const markup =
              params.get("component") === "branches"
                ? renderToString(
                    createElement(BranchFixture, { initialBranch: params.has("rich") ? 0 : 1 }),
                  )
                : ""
            response.setHeader("Content-Type", "text/html; charset=utf-8")
            response.end(
              await vite.transformIndexHtml(
                "/interaction-test",
                `<style>
                  section[aria-label="Attribute table"] { position: fixed; bottom: 0; left: 0; right: 0; }
                  button[aria-label="Resize attribute table"] { width: 100%; height: 8px; display: block; }
                  [data-slot="chart"] { width: 810px; height: 250px; }
                </style><div id="root">${markup}</div>
                <script type="module" src="/scripts/__tests__/interaction-regressions.fixture.tsx"></script>`,
              ),
            )
          })
        },
      },
    ],
    resolve: {
      alias: [
        {
          find: /^\.\/code-block-shiki$/,
          replacement: fileURLToPath(new URL("./shiki.ts", import.meta.url)),
        },
        {
          find: "@/components/ui",
          replacement: fileURLToPath(new URL("../../registry/ui", import.meta.url)),
        },
        {
          find: "@/components/blocks",
          replacement: fileURLToPath(new URL("../../registry/blocks", import.meta.url)),
        },
        {
          find: "@/lib/utils",
          replacement: fileURLToPath(new URL("../../registry/lib/utils.ts", import.meta.url)),
        },
        {
          find: "@/lib/mapseek-labels",
          replacement: fileURLToPath(new URL("../../registry/lib/labels.ts", import.meta.url)),
        },
        {
          find: "@/lib/svg-data-uri",
          replacement: fileURLToPath(
            new URL("../../registry/lib/svg-data-uri.ts", import.meta.url),
          ),
        },
        { find: "@", replacement: repoRoot },
        {
          find: "@registry",
          replacement: fileURLToPath(new URL("../../registry", import.meta.url)),
        },
      ],
    },
    server: { middlewareMode: true, hmr: false, ws: { server: httpServer }, watch: null },
    optimizeDeps: {
      entries: ["scripts/__tests__/interaction-regressions.fixture.tsx"],
      include: ["@codemirror/commands"],
    },
  })
  // Finish the static import crawl and dependency writes before navigation.
  // Under parallel test load, cold prebundling can exceed the action timeout.
  await server.transformRequest("/scripts/__tests__/interaction-regressions.fixture.tsx")
  await server.waitForRequestsIdle()
  const optimizer = server.environments.client.depsOptimizer
  await optimizer?.scanProcessing
  await Promise.all(
    optimizer?.metadata.depInfoList.map((dependency) => dependency.processing) ?? [],
  )

  httpServer.on("request", server.middlewares)
  httpServer.listen(0, "127.0.0.1")
  await once(httpServer, "listening")
  const address = httpServer.address()
  if (!address || typeof address === "string") throw new Error("Missing HTTP test server port")
  baseUrl = `http://127.0.0.1:${address.port}/`
  browser = await chromium.launch({
    headless: true,
    ...(process.env.PLAYWRIGHT_BROWSER_CHANNEL
      ? { channel: process.env.PLAYWRIGHT_BROWSER_CHANNEL }
      : {}),
  })
}, 60_000)

beforeEach(async () => {
  errors = []
  page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
  page.setDefaultTimeout(5000)
  page.on("pageerror", (error) => errors.push(error.message))
})

afterEach(async () => {
  await page?.close()
  expect(errors).toEqual([])
})

afterAll(async () => {
  try {
    await browser?.close()
  } finally {
    try {
      if (httpServer?.listening) {
        httpServer.closeAllConnections()
        await new Promise<void>((resolve, reject) => {
          httpServer.close((error) => (error ? reject(error) : resolve()))
        })
      }
    } finally {
      try {
        await server?.close()
      } finally {
        if (cacheDir) await rm(cacheDir, { recursive: true, force: true })
      }
    }
  }
}, 30_000)

it("hydrates the controlled branch and preserves visited keyed replies", async () => {
  await page.goto(`${baseUrl}interaction-test?component=branches`)
  const plain = page.getByText("Plain")
  const code = page.locator('[data-slot="code-block"]')
  const draft = page.getByRole("textbox", { name: "Draft" })
  const previous = page.getByRole("button", { name: "Previous response" })
  await browserExpect(page.getByText("2 of 3")).toBeVisible()
  await previous.click()
  await browserExpect(plain).toBeVisible()
  await browserExpect(code).toHaveCount(0)
  await browserExpect(page.locator('input[aria-label="Draft"]')).toHaveCount(0)
  await page.getByText("Accept 1").click()
  await browserExpect(page.locator('[data-slot="message-response"]')).toBeVisible()
  await draft.fill("preserved")
  await previous.click()
  await page.getByText("Accept 3").click()
  await browserExpect(code).toBeVisible()
  await page.getByText("Rotate", { exact: true }).click()
  await browserExpect(plain).toBeVisible()
  await previous.click()
  await page.getByText("Accept 2").click()
  await browserExpect(draft).toHaveValue("preserved")
})

it("keeps hydrated input visible during a delayed Markdown import and retries with fresh text", async () => {
  let release!: () => void
  const pending = new Promise<void>((resolve) => {
    release = resolve
  })
  const pattern = "**/registry/ai-elements/markdown.tsx*"
  await page.route(
    pattern,
    async (route) => {
      await pending
      await route.fulfill({ status: 503, body: "Unavailable" })
    },
    { times: 1 },
  )
  const requested = page.waitForRequest(pattern)
  await page.goto(`${baseUrl}interaction-test?component=branches&rich`, {
    waitUntil: "domcontentloaded",
  })
  await requested
  const draft = page.getByRole("textbox", { name: "Draft" })
  const text = page.locator('[data-fallback="text"]')
  try {
    await draft.fill(" pending")
    await browserExpect(text).toHaveText("查看**图层**详情 pending")
  } finally {
    release()
  }
  const retry = page.getByRole("button", { name: "Retry Markdown" })
  await browserExpect(retry).toBeVisible()
  await draft.fill(" updated")
  await browserExpect(text).toHaveText("查看**图层**详情 updated")
  await retry.click()
  await browserExpect(page.locator('[data-slot="message-response"]')).toHaveText(
    "查看图层详情 updated",
  )
  await browserExpect(draft).toHaveValue(" updated")
  await page.getByRole("button", { name: "Next response" }).click()
  await page.getByText("Accept 2").click()
  await browserExpect(page.getByText("Plain")).toBeVisible()
})

async function failFirstImport(component: string, path: string) {
  await page.route(`**/${path}*`, (route) => route.fulfill({ status: 503, body: "Unavailable" }), {
    times: 1,
  })
  await page.goto(`${baseUrl}interaction-test?component=${component}`)
}

it.each([
  ["add-field-form", "Date"],
  ["attr-inspector", "Editable"],
])("keeps the edited date in %s when the calendar recovers", async (name, option) => {
  await failFirstImport(name, "registry/ui/calendar.tsx")
  await page.getByText(option, { exact: true }).click()
  const trigger = page.locator('[data-slot="popover-trigger"]')
  await trigger.press("Enter")
  const date = page.locator('input[type="date"]')
  await browserExpect(date).toBeFocused()
  await date.fill("2030-06-15")
  await date.press("Escape")
  await browserExpect(trigger).toHaveText("2030-06-15")
  await trigger.press("Enter")
  await browserExpect(page.locator('[aria-selected="true"][data-day="2030-06-15"]')).toBeVisible()
})

it("shares a Markdown retry across replies and keeps their own latest content", async () => {
  await failFirstImport("replies", "registry/ai-elements/markdown.tsx")
  const retries = page.getByRole("button", { name: "Retry Markdown" })
  await browserExpect(retries).toHaveCount(2)
  await page.getByLabel("Reply").fill("updated")
  let release!: () => void
  const pending = new Promise<void>((resolve) => {
    release = resolve
  })
  let requests = 0
  await page.route("**/registry/ai-elements/markdown.tsx*", async (route) => {
    requests++
    await pending
    await route.continue()
  })
  try {
    await retries.first().click()
    await browserExpect(retries.last()).toBeDisabled()
    const toggle = page.getByRole("button", { name: "Toggle table" })
    await toggle.click()
    await browserExpect(retries).toHaveCount(1)
    await toggle.click()
    await browserExpect(retries).toHaveCount(2)
    await page.getByLabel("Reply").fill("updated again")
  } finally {
    release()
  }
  await browserExpect(page.locator('[data-streamdown="strong"]')).toHaveText("Second")
  await browserExpect(page.locator("li").last()).toContainText("updated again")
  await browserExpect(page.locator("table")).toContainText("North")
  await browserExpect(retries).toHaveCount(0)
  expect(requests).toBe(1)
})

it("keeps edited NoData and the original colormap when cancelling after retry", async () => {
  await failFirstImport(
    "raster-style-panel",
    "registry/blocks/raster-style-panel/CustomColormapDialog.tsx",
  )
  const noDataInput = page.getByRole("textbox", { name: "Custom NoData value" })
  await noDataInput.click()
  await noDataInput.selectText()
  await noDataInput.pressSequentially("-7777")
  await noDataInput.blur()
  await page
    .getByRole("radiogroup", { name: "Colormap" })
    .getByRole("radio", { name: "Custom", exact: true })
    .click()
  await page.getByRole("button", { name: "Retry" }).click()
  await browserExpect(page.getByRole("dialog")).toBeVisible()
  await page.keyboard.press("Escape")
  await browserExpect(page.getByRole("dialog")).toHaveCount(0)
  expect(JSON.parse(await page.locator("pre").innerText())).toMatchObject({
    colormap: { kind: "named", name: "viridis" },
    nodata: { custom: -7777 },
  })
})

it("retries highlighting without changing the code", async () => {
  await failFirstImport("code-block", "scripts/__tests__/shiki.ts")
  const code = page.locator("pre code")
  const original = await code.textContent()
  await page.getByRole("button", { name: "Retry highlighting" }).click()
  await browserExpect(code.locator('span[style*="--shiki-light"]').first()).toBeVisible()
  expect(await code.textContent()).toBe(original)
})

it("submits through an enabled prompt action even when the first is disabled", async () => {
  await page.goto(`${baseUrl}interaction-test?component=multi-submit`)
  const input = page.getByRole("textbox")
  await input.fill("click")
  await page.getByRole("button", { name: "Send" }).click()
  await browserExpect(page.locator("output")).toHaveText("click")
  await input.fill("keyboard")
  await input.press("Enter")
  await browserExpect(page.locator("output")).toHaveText("keyboard")
})

it("keeps CR-only code lines after syntax highlighting", async () => {
  await page.goto(`${baseUrl}interaction-test?component=code-block`)
  const block = page.locator('[data-slot="code-block"]')
  await browserExpect(block.locator('span[style*="--shiki-light"]').first()).toBeVisible()
  await browserExpect(block.locator("[data-line]")).toHaveCount(3)
  await browserExpect(block.locator('[data-line="2"]')).toContainText('"count": 1')
})

it("keeps the submitting form available after reading attachments", async () => {
  await page.goto(`${baseUrl}interaction-test?component=prompt`)
  await page.locator('input[type="file"]').setInputFiles({
    name: "draft.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("draft"),
  })
  await page.getByRole("button", { name: "Send" }).click()
  await browserExpect(page.locator("output")).toHaveText("prompt 1 true")
})

it("toggles JSON viewer rows on every click without changing their parent or siblings", async () => {
  await page.goto(`${baseUrl}interaction-test?component=json-viewer`)
  const root = page.locator('[data-slot="collapsible-trigger"]').first()
  const properties = page.getByRole("button", { name: /'properties'/ })
  const geometry = page.getByRole("button", { name: /'geometry'/ })
  const versions = page.getByRole("button", { name: /'versions'/ })
  for (const open of [false, true, false, true]) {
    await properties.click()
    await browserExpect(properties).toHaveAttribute("aria-expanded", String(open))
    await browserExpect(root).toHaveAttribute("aria-expanded", "true")
    await browserExpect(geometry).toHaveAttribute("aria-expanded", "true")
  }
  await versions.click()
  await browserExpect(versions).toHaveAttribute("aria-expanded", "false")
  await versions.press("Enter")
  await browserExpect(versions).toHaveAttribute("aria-expanded", "true")
  await versions.press("Space")
  await browserExpect(versions).toHaveAttribute("aria-expanded", "false")
  await page.getByRole("button", { name: "Collapse all", exact: true }).click()
  await browserExpect(properties).toHaveAttribute("aria-expanded", "false")
  await properties.click()
  await browserExpect(properties).toHaveAttribute("aria-expanded", "true")
  await page.getByRole("button", { name: "Expand all", exact: true }).click()
  await browserExpect(versions).toHaveAttribute("aria-expanded", "true")
}, 30_000)

it.each([
  ["ack1", "clone"],
  ["clone", "ack1"],
])("keeps drafts when %s is replayed via %s after a different edit", async (first, last) => {
  await page.goto(`${baseUrl}interaction-test?component=controlled-json`)
  const editor = page.getByRole("textbox", { name: "Probe" })
  await editor.click()
  for (const text of ['{"id":1}', '{"id":2}', '{"draft":']) {
    await page.keyboard.press("ControlOrMeta+a")
    await page.keyboard.insertText(text)
  }
  for (const action of [first, "ack2", last, "blur"]) await page.locator(`#${action}`).click()
  await browserExpect(
    page.locator(".cm-lintRange-error, .cm-lint-marker-error").first(),
  ).toBeVisible()
  await browserExpect(editor).toHaveText('{"draft":')
})

it.each(["clone", "ack1"])("applies a parent mutation after %s on blur", async (first) => {
  await page.goto(`${baseUrl}interaction-test?component=controlled-json`)
  const editor = page.getByRole("textbox", { name: "Probe" })
  await editor.click()
  for (const text of ['{"id":1}', '{"draft":']) {
    await page.keyboard.press("ControlOrMeta+a")
    await page.keyboard.insertText(text)
  }
  await page.locator(`#${first}`).click()
  await page.locator("#normalize").click()
  await browserExpect(editor).toHaveText('{"draft":')
  await page.locator("#blur").click()
  await browserExpect(editor).toHaveText('{"id": 9}')
})

it.each(["clone", "normalize"])(
  "handles large document %s after a second large edit",
  async (action) => {
    await page.goto(`${baseUrl}interaction-test?component=controlled-json`)
    const editor = page.getByRole("textbox", { name: "Probe" })
    await editor.click()
    for (const id of [1, 2]) {
      await page.keyboard.press("ControlOrMeta+a")
      await page.keyboard.insertText(JSON.stringify({ id, x: Array(700).fill("a".repeat(100)) }))
      await browserExpect(page.locator("output")).toContainText(`"num":${id}`)
    }
    await page.keyboard.press("ControlOrMeta+a")
    await page.keyboard.insertText('{"draft":')
    await page.locator(`#${action}`).click()
    await page.locator("#blur").click()
    if (action === "normalize") {
      await browserExpect(editor).toContainText('"id": 9')
    } else {
      await browserExpect(
        page.locator(".cm-lintRange-error, .cm-lint-marker-error").first(),
      ).toBeVisible()
      await browserExpect(editor).toHaveText('{"draft":')
    }
  },
)

it.each([
  ["ack1", 8],
  ["clone", 8],
  ["normalize", 9],
] as const)("protects a parent change after %s from a delayed copy", async (action, id) => {
  await page.goto(`${baseUrl}interaction-test?component=controlled-json`)
  const editor = page.getByRole("textbox", { name: "Probe" })
  await editor.click()
  await page.keyboard.press("ControlOrMeta+a")
  await page.keyboard.insertText('{"id":1}')
  await page.locator(`#${action}`).click()
  if (action !== "normalize") await page.locator("#normalizeCurrent").click()
  await page.locator("#replay").click()
  await page.locator("#blur").click()
  await browserExpect(editor).toHaveText(`{"id": ${id}}`)
})

it("applies the latest normalized object even if an older edit has equal content", async () => {
  await page.goto(`${baseUrl}interaction-test?component=controlled-json`)
  const editor = page.getByRole("textbox", { name: "Probe" })
  await editor.click()
  for (const text of ['{"id":1}', '{"id":9}']) {
    await page.keyboard.press("ControlOrMeta+a")
    await page.keyboard.insertText(text)
  }
  for (const action of ["normalize", "external", "ack1", "blur"]) {
    await page.locator(`#${action}`).click()
  }
  await browserExpect(editor).toHaveText('{"id": 9}')
})

it("preserves an external change across ambiguous primitive acknowledgements", async () => {
  await page.goto(`${baseUrl}interaction-test?component=controlled-json`)
  const editor = page.getByRole("textbox", { name: "Probe" })
  await editor.click()
  await page.keyboard.press("ControlOrMeta+a")
  await page.keyboard.insertText("1")
  await page.locator("#external").click()
  await page.keyboard.press("ControlOrMeta+a")
  await page.keyboard.insertText("1 ")
  await page.locator("#ack1").click()
  await page.locator("#blur").click()
  await browserExpect(editor).toHaveText('{"external": true}')
})

it("keeps a delayed original beyond eight edits from displacing an external update", async () => {
  await page.goto(`${baseUrl}interaction-test?component=controlled-json`)
  const editor = page.getByRole("textbox", { name: "Probe" })
  await editor.click()
  for (let i = 1; i <= 12; i++) {
    await page.keyboard.press("ControlOrMeta+a")
    await page.keyboard.insertText(JSON.stringify({ id: i }))
  }
  await browserExpect(page.locator("output")).toContainText('"num":12')
  await page.locator("#external").click()
  await page.locator("#ack1").click()
  await browserExpect(editor).toHaveText('{"id":12}')
  await page.locator("#blur").click()
  await browserExpect(editor).toHaveText('{"external": true}')
})

it.each(["ack1", "clone"])(
  "preserves a deferred replacement across equal edits and %s",
  async (action) => {
    await page.goto(`${baseUrl}interaction-test?component=controlled-json`)
    const editor = page.getByRole("textbox", { name: "Probe" })
    await editor.click()
    await page.keyboard.press("ControlOrMeta+a")
    await page.keyboard.insertText('{"id":1}')
    await page.locator("#external").click()
    await page.keyboard.press("ControlOrMeta+a")
    await page.keyboard.insertText('{"id": 1}')
    await page.locator(`#${action}`).click()
    await page.locator("#blur").click()
    await browserExpect(editor).toHaveText('{"external": true}')
  },
)

it("keeps formatting on a round trip and discards a same-value draft only on remount", async () => {
  await page.goto(`${baseUrl}interaction-test?component=controlled-json`)
  const editor = page.getByRole("textbox", { name: "Probe" })
  await editor.click()
  for (const text of ['{"id":1}', '{"id":0}']) {
    await page.keyboard.press("ControlOrMeta+a")
    await page.keyboard.insertText(text)
  }
  await page.locator("#ack1").click()
  await page.locator("#ack2").click()
  await page.locator("#blur").click()
  await browserExpect(editor).toHaveText('{"id":0}')
  await editor.click()
  await page.keyboard.press("ControlOrMeta+a")
  await page.keyboard.insertText('{"draft":')
  await page.locator("#reset").click()
  await page.locator("#blur").click()
  await browserExpect(editor).toHaveText('{"draft":')
  await page.locator("#discard").click()
  await browserExpect(editor).toHaveText('{"id": 0}')
  await editor.press("ControlOrMeta+z")
  await browserExpect(editor).toHaveText('{"id": 0}')
})

it("keeps a newer invalid draft across delayed acknowledgements", async () => {
  await page.goto(`${baseUrl}interaction-test?component=controlled-json`)
  const editor = page.getByRole("textbox", { name: "Probe" })
  await editor.click()
  for (const text of ['{"a":1}', '{"b":2}', '{"unfinished":']) {
    await page.keyboard.press("ControlOrMeta+a")
    await page.keyboard.insertText(text)
    await browserExpect(editor).toHaveText(text)
  }
  await page.locator("#ack1").click()
  await page.locator("#blur").click()
  await browserExpect(
    page.locator(".cm-lintRange-error, .cm-lint-marker-error").first(),
  ).toBeVisible()
  await page.locator("#ack2").click()
  await browserExpect(editor).toHaveText('{"unfinished":')
  await browserExpect(page.locator("output")).toHaveText('{"num":2,"value":{"b":2}}')
})

it.each([
  ["reset", '{"id": 0}'],
  ["clone", '{"external": true}'],
])("preserves a deferred external update across %s", async (action, expected) => {
  await page.goto(`${baseUrl}interaction-test?component=controlled-json`)
  const editor = page.getByRole("textbox", { name: "Probe" })
  await editor.click()
  await page.keyboard.press("ControlOrMeta+a")
  await page.keyboard.insertText('{"a":1}')
  await page.locator("#external").click()
  await page.locator(`#${action}`).click()
  await browserExpect(editor).toBeFocused()
  await browserExpect(editor).toHaveText('{"a":1}')
  await page.locator("#blur").click()
  await browserExpect(editor).toHaveText(expected)
  await browserExpect(page.locator("output")).toContainText('"num":1')
})

it("keeps a new draft when refocusing right after an external replacement", async () => {
  await page.goto(`${baseUrl}interaction-test?component=controlled-json`)
  const editor = page.getByRole("textbox", { name: "Probe" })
  await editor.click()
  await page.keyboard.press("ControlOrMeta+a")
  await page.keyboard.insertText('{"first":1}')
  await page.locator("#external").press("Enter")
  await editor.focus()
  await page.keyboard.press("ControlOrMeta+a")
  await page.keyboard.insertText('{"unfinished":')
  await browserExpect(
    page.locator(".cm-lintRange-error, .cm-lint-marker-error").first(),
  ).toBeVisible()
  await browserExpect(editor).toHaveText('{"unfinished":')
  await browserExpect(page.locator("output")).toHaveText('{"num":1,"value":{"external":true}}')
})

it("undoes and redoes a full JSON replacement and consecutive typing", async () => {
  await page.goto(`${baseUrl}interaction-test?component=json`)
  const editor = page.getByRole("textbox", { name: "JSON document" })
  const original = '{"enabled": true, "name": "Original"}'
  await browserExpect(editor).toHaveText(original)
  await editor.click()
  await page.keyboard.press("ControlOrMeta+a")
  await page.keyboard.insertText('{"review":123}')
  await browserExpect(editor).toHaveText('{"review":123}')
  await page.keyboard.press("ControlOrMeta+z")
  await browserExpect(editor).toHaveText(original)
  await page.keyboard.press(redoShortcut)
  await browserExpect(editor).toHaveText('{"review":123}')
  await page.keyboard.press("End")
  await page.keyboard.press("ArrowLeft")
  await page.keyboard.type("45")
  await browserExpect(editor).toHaveText('{"review":12345}')
  await page.keyboard.press("ControlOrMeta+z")
  await browserExpect(editor).toHaveText('{"review":123}')
  await page.keyboard.press(redoShortcut)
  await browserExpect(editor).toHaveText('{"review":12345}')
}, 30_000)

it("keeps an external JSON replacement coherent across undo and redo", async () => {
  await page.goto(`${baseUrl}interaction-test?component=json`)
  const editor = page.getByRole("textbox", { name: "JSON document" })
  await editor.click()
  await page.keyboard.press("ControlOrMeta+a")
  await page.keyboard.insertText('{"review":123}')
  await page.getByRole("button", { name: "Load external JSON" }).click()
  await browserExpect(editor).toHaveText('{"external": true}')
  await editor.click()
  await page.keyboard.press("ControlOrMeta+z")
  await browserExpect(editor).toHaveText('{"review":123}')
  await page.keyboard.press(redoShortcut)
  await browserExpect(editor).toHaveText('{"external": true}')
}, 30_000)

it("shows fractional bin ranges and counts during keyboard navigation", async () => {
  await page.goto(`${baseUrl}interaction-test?component=band-stat`)
  const chart = page.getByRole("application")
  const tooltip = page.locator('[data-slot="chart-tooltip"]')
  await browserExpect(chart).toContainText("0.010625")
  await page.keyboard.press("Tab")
  await browserExpect(chart).toBeFocused()
  await browserExpect(tooltip).toContainText("0.01 - 0.01125")
  await browserExpect(tooltip).toContainText("Pixel count")
  await browserExpect(tooltip.getByText("13", { exact: true })).toBeVisible()
  await page.keyboard.press("ArrowRight")
  await browserExpect(tooltip).toContainText("0.01125 - 0.0125")
  await browserExpect(tooltip.getByText("14", { exact: true })).toBeVisible()
}, 30_000)

it("sizes the sheet on mount and preserves the dragged height within viewport limits", async () => {
  await page.setViewportSize({ width: 1280, height: 1000 })
  await page.goto(`${baseUrl}interaction-test?component=sheet`)
  const sheet = page.getByRole("region", { name: "Attribute table" })
  const toggle = page.getByRole("button", { name: "Toggle fullscreen" })
  await browserExpect(sheet).toHaveCSS("height", "400px")
  await page.getByRole("button", { name: "Resize attribute table" }).hover()
  await page.mouse.down()
  await page.mouse.move(640, 500)
  await page.mouse.up()
  await browserExpect(sheet).toHaveCSS("height", "500px")
  await page.setViewportSize({ width: 1280, height: 1200 })
  await browserExpect(sheet).toHaveCSS("height", "500px")
  await toggle.click()
  await browserExpect(sheet).toHaveCSS("height", "1200px")
  await page.setViewportSize({ width: 1280, height: 550 })
  await browserExpect(sheet).toHaveCSS("height", "550px")
  await toggle.click()
  await browserExpect(sheet).toHaveCSS("height", "450px")
  await page.setViewportSize({ width: 1280, height: 500 })
  await browserExpect(sheet).toHaveCSS("height", "400px")
}, 30_000)

it("enters and leaves fullscreen within one continuous sheet drag", async () => {
  await page.goto(`${baseUrl}interaction-test?component=sheet`)
  const sheet = page.getByRole("region", { name: "Attribute table" })
  const handle = page.getByRole("button", { name: "Resize attribute table" })
  await browserExpect(sheet).toHaveCSS("height", "320px")
  await handle.hover()
  await page.mouse.down()
  await page.mouse.move(640, 120)
  await browserExpect(sheet).toHaveCSS("height", "800px")
  await page.mouse.move(640, 500)
  await browserExpect(sheet).toHaveCSS("height", "300px")
  await page.mouse.up()
  await page.mouse.move(640, 400)
  await browserExpect(sheet).toHaveCSS("height", "300px")
  await page.getByRole("button", { name: "Toggle fullscreen" }).click()
  await browserExpect(sheet).toHaveCSS("height", "800px")
  await page.getByRole("button", { name: "Toggle fullscreen" }).click()
  await browserExpect(sheet).toHaveCSS("height", "300px")
}, 30_000)

it("preserves an empty color draft while clearing, reopening, and typing a new color", async () => {
  await page.goto(`${baseUrl}interaction-test?component=color`)
  const input = page.getByRole("textbox", { name: "Color", exact: true })
  await input.fill("")
  await page.getByRole("button", { name: "Clear externally" }).focus()
  await browserExpect(input).toHaveValue("")
  await page.getByRole("button", { name: "Choose color" }).click()
  await browserExpect(input).toHaveValue("")
  await input.fill("#")
  await browserExpect(input).toHaveValue("#")
  await input.fill("#ff0000")
  await browserExpect(input).toHaveValue("#ff0000")
  await page.getByRole("button", { name: "Choose color" }).click()
  await page.getByRole("button", { name: "Clear externally" }).click()
  await browserExpect(input).toHaveValue("")
  await page.getByRole("button", { name: "Toggle disabled" }).click()
  await browserExpect(input).toBeDisabled()
  await browserExpect(input).toHaveValue("")
  await browserExpect(page.getByRole("button", { name: "Choose color" })).toBeDisabled()
}, 30_000)

it("stops a live drag when the sheet unmounts", async () => {
  await page.goto(`${baseUrl}interaction-test?component=sheet`)
  await page.getByRole("button", { name: "Resize attribute table" }).hover()
  await page.mouse.down()
  await page.mouse.move(640, 450)
  const height = page.getByRole("status", { name: "Sheet height" })
  await browserExpect(height).toHaveText("350")
  await page.getByRole("button", { name: "Toggle sheet" }).focus()
  await page.keyboard.press("Enter")
  await browserExpect(page.getByRole("region", { name: "Attribute table" })).toHaveCount(0)
  await page.mouse.move(640, 300)
  await page.evaluate(() => new Promise(requestAnimationFrame))
  await browserExpect(height).toHaveText("350")
  await page.mouse.up()
}, 30_000)

it("updates the dropdown model selector across metadata refresh and disables cleanly", async () => {
  await page.goto(`${baseUrl}interaction-test?component=choices`)
  const trigger = page.locator('[data-slot="model-selector-trigger"]')
  await trigger.click()
  await page.evaluate(() => window.dispatchEvent(new Event("refresh-choices")))
  await browserExpect(page.getByRole("menuitemradio", { name: "Renamed" })).toBeVisible()
  await page.getByRole("menuitemradio", { name: "Renamed" }).click()
  await browserExpect(trigger).toHaveText("Renamed")
  await trigger.click()
  await page.evaluate(() => window.dispatchEvent(new Event("refresh-choices")))
  await browserExpect(page.getByRole("menuitemradio", { name: "Second" })).toBeVisible()
  await page.evaluate(() => window.dispatchEvent(new Event("toggle-availability")))
  await browserExpect(page.getByRole("menu")).toHaveCount(0)
  await browserExpect(trigger).toBeDisabled()
  await page.evaluate(() => window.dispatchEvent(new Event("toggle-availability")))
  await browserExpect(trigger).toBeEnabled()
  await browserExpect(page.getByRole("menu")).toHaveCount(0)
  await browserExpect(trigger).toHaveText("Second")
})

it("does not restore a removed citation when the list grows", async () => {
  await page.goto(`${baseUrl}interaction-test?component=choices`)
  await page.locator('[data-slot="inline-citation-trigger"]').click()
  await page.getByRole("button", { name: "Next source" }).click()
  const link = page.getByRole("link")
  await browserExpect(link).toHaveAttribute("href", "https://example.com/B")
  await page.evaluate(() => window.dispatchEvent(new Event("refresh-choices")))
  await browserExpect(link).toHaveAttribute("href", "https://example.com/A")
  await page.evaluate(() => window.dispatchEvent(new Event("refresh-choices")))
  await browserExpect(page.getByRole("button", { name: "Next source" })).toBeVisible()
  await browserExpect(link).toHaveAttribute("href", "https://example.com/A")
})

it("keeps keyboard focus in the queue when the move action becomes disabled", async () => {
  await page.goto(`${baseUrl}interaction-test?component=queue`)
  const move = page.getByRole("button", { name: "Move to front · Measure survey coverage" })
  await move.press("Enter")
  await browserExpect(move).toBeDisabled()
  await browserExpect(page.getByRole("button", { name: /Pending/ })).toBeFocused()
})

it("renders dynamically replaced models and honors disabled options in the menu", async () => {
  await page.goto(`${baseUrl}interaction-test?component=choices`)
  const trigger = page.locator('[data-slot="model-selector-trigger"]')
  await trigger.click()
  const replace = (names: string[], disabled?: string) =>
    page.evaluate(
      ({ names, disabled }) => {
        const detail = names.map((name) => ({ name, id: name, disabled: name === disabled }))
        window.dispatchEvent(new CustomEvent("replace-models", { detail }))
      },
      { names, disabled },
    )
  await replace(["Alpha", "Beta", "Gamma"], "Beta")
  await browserExpect(page.getByRole("menuitemradio", { name: "Alpha" })).toBeEnabled()
  await browserExpect(page.getByRole("menuitemradio", { name: "Beta" })).toHaveAttribute(
    "aria-disabled",
    "true",
  )
  await replace(["Zulu", "Alpha"])
  await page.getByRole("menuitemradio", { name: "Zulu" }).click()
  await browserExpect(trigger).toHaveText("Zulu")
})
