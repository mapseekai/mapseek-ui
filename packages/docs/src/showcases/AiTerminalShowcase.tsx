import { useCallback, useEffect, useState } from "react"
import {
  Terminal,
  TerminalActions,
  TerminalClearButton,
  TerminalContent,
  TerminalCopyButton,
  TerminalHeader,
  TerminalStatus,
  TerminalTitle,
} from "@/registry/ai-elements/terminal"
import type { LocalizedDemoProps } from "./types"

const ansiOutput = `\u001B[32m✓\u001B[0m Compiled successfully in 1.2s

\u001B[1m\u001B[34minfo\u001B[0m  - Collecting page data...
\u001B[1m\u001B[34minfo\u001B[0m  - Generating static pages (0/3)
\u001B[32m✓\u001B[0m Generated static pages (3/3)

\u001B[1m\u001B[33mwarn\u001B[0m  - Using \u001B[1mexperimental\u001B[0m server actions

\u001B[36mRoute (app)\u001B[0m                              \u001B[36mSize\u001B[0m     \u001B[36mFirst Load JS\u001B[0m
\u001B[37m┌ ○ /\u001B[0m                                    \u001B[32m5.2 kB\u001B[0m   \u001B[32m87.3 kB\u001B[0m
\u001B[37m├ ○ /about\u001B[0m                               \u001B[32m2.1 kB\u001B[0m   \u001B[32m84.2 kB\u001B[0m
\u001B[37m└ ○ /contact\u001B[0m                             \u001B[32m3.8 kB\u001B[0m   \u001B[32m85.9 kB\u001B[0m

\u001B[32m✓\u001B[0m Build completed successfully!
\u001B[90mTotal time: 3.45s\u001B[0m
`

export function AiTerminalOverviewDemo(_props: LocalizedDemoProps) {
  const [output, setOutput] = useState(ansiOutput)
  const [isStreaming, setIsStreaming] = useState(false)

  useEffect(() => {
    if (!isStreaming) return
    let index = 0
    const interval = setInterval(() => {
      if (index < ansiOutput.length) {
        index += 12
        setOutput(ansiOutput.slice(0, index))
      } else {
        setIsStreaming(false)
        clearInterval(interval)
      }
    }, 20)
    return () => clearInterval(interval)
  }, [isStreaming])

  const handleClear = useCallback(() => {
    setOutput("")
    setIsStreaming(false)
  }, [])

  return (
    <div className="mx-auto w-full max-w-2xl">
      <Terminal isStreaming={isStreaming} onClear={handleClear} output={output}>
        <TerminalHeader>
          <TerminalTitle>pnpm build</TerminalTitle>
          <TerminalActions>
            <TerminalStatus />
            <TerminalCopyButton />
            <TerminalClearButton />
          </TerminalActions>
        </TerminalHeader>
        <TerminalContent />
      </Terminal>
    </div>
  )
}
