import { useState } from "react"
import { createRoot } from "react-dom/client"
import { CodeBlock } from "@/components/ai-elements/code-block"
import { LazyMessageResponse } from "@/components/ai-elements/lazy-markdown"
import { MessageBranch, MessageBranchContent } from "@/components/ai-elements/message"
import { Button } from "@/components/ui/button"
import "./app.css"

const samples = {
  text: "Plain text",
  json: '{"name":"Beijing"}',
  "c++": "int main() { return 42; }",
  elisp: '(message "地块")',
  typescript: "const count: number = 128",
  unknown: "<example>128</example>",
}
const markdown = "查看**图层**详情\n\n- 128 parcels\n- `EPSG:4326`"

function Example() {
  const [language, setLanguage] = useState<keyof typeof samples>("text")
  const [rich, setRich] = useState(false)
  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-4 p-6">
      <h1>Mapseek AI</h1>
      <div className="flex flex-wrap gap-2">
        {Object.entries(samples).map(([name]) => (
          <Button
            key={name}
            aria-pressed={language === name}
            onClick={() => setLanguage(name as keyof typeof samples)}
          >
            {name}
          </Button>
        ))}
      </div>
      <CodeBlock code={samples[language]} language={language} />
      <Button aria-pressed={rich} onClick={() => setRich(!rich)}>
        Markdown
      </Button>
      <MessageBranch branch={rich ? 1 : 0}>
        <MessageBranchContent>
          <p>{markdown}</p>
          <LazyMessageResponse mode="static">{markdown}</LazyMessageResponse>
        </MessageBranchContent>
      </MessageBranch>
    </main>
  )
}

const root = document.getElementById("root")
if (root) createRoot(root).render(<Example />)
