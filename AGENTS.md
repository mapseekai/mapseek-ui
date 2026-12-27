# Mapseek UI 项目约定

本文件是仓库的唯一指令维护入口。文档站沿用同一份约定。

## 组件交付

- 交付物是 shadcn registry 的源码条目。根 `registry.json` 引入五份清单。变更公共 API、目标路径或依赖时，检查导出、清单、安装后别名、第三方声明、中英 MDX 和独立消费示例。
- 公开文档与更新日志默认使用英文（`README.md`、`CHANGELOG.md`、`DESIGN.md`、`packages/docs/content/docs/**/*.mdx`），并同步维护对应中文版本（`*.zh-CN.md`、`*.zh-CN.mdx`、`meta.zh-CN.json`）。发布说明默认英文，同时在 `CHANGELOG.zh-CN.md` 保留中文版。
- 以 `DESIGN.md` 和 `registry/theme/registry.json` 为准。`registry/ui` 负责变体、尺寸、键盘和焦点。区块组合原语，调用点使用布局类。保留注入的标签、空态与错误态、文件限制及资源清理。
- GIS 区块从宿主接收数据并发出事件。请求、地图实例、模型和存储由宿主管理。区分未加载、空集和零值。核对坐标单位、直方图区间和视口变化。
- 修改生成内容时先找源文件或生成脚本，复核生成差异，避免把本地日志、私有配置和内部链接放进公开仓库、站点或 registry。

## 验证

在仓库根使用 Node.js ≥20.19 和 pnpm 10.14.0。环境准备见 `README.md`，CI 使用 Node.js 22 和冻结锁文件。按改动选择检查，记录实际执行结果和缺口。

- 格式、设计规则与类型用 `pnpm lint:all`、`pnpm typecheck`。`pnpm format` 会写回文件。
- 非浏览器测试用 `pnpm exec vitest run --exclude scripts/__tests__/interaction-regressions.test.ts`。可按路径运行相关用例。`pnpm test` 包含启动 Chromium 的测试，`docs:verify` 还会调用 `docs:visual`。AI 浏览器交互遵循用户指定的执行方式。未验证的交互单独列出。
- 清单用 `pnpm registry:validate`。增删条目另跑 `pnpm registry:validate --complete`。消费者安装先构建 registry，再运行 `pnpm verify:items button map-controls layer-panel` 或替换为受影响条目。
- 文档与主题用 `pnpm design:lint`、`pnpm docs:check-i18n`、`pnpm docs:check-examples`。Pages 构建使用 `NEXT_PUBLIC_BASE_PATH=/mapseek-ui pnpm docs:build`。
- `registry:build` 清空并重建两处 registry 输出。`docs:build`、`docs:dev` 和 `verify:examples` 会更新受跟踪的生成物。只读审查在隔离检出中验证，保留用户工作区。消费者验证会安装依赖并使用本地端口。

## 文档站的 Next.js 规则

下面的框架维护块适用于 `packages/docs`。其中的相对路径以 `packages/docs/` 为基准，修改站点前先查阅所安装版本的本地文档。保留原始标记，便于 Next.js 检查版本。

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
