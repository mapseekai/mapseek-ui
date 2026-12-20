import { Suspense, useState } from "react"
import { CodeBlock } from "../../registry/ai-elements/code-block"
import { LazyMessageResponse } from "../../registry/ai-elements/lazy-markdown"
import {
  MessageBranch,
  MessageBranchContent,
  MessageBranchNext,
  MessageBranchPage,
  MessageBranchPrevious,
  MessageBranchSelector,
} from "../../registry/ai-elements/message"

export function BranchFixture({ initialBranch = 1 }: { initialBranch?: number }) {
  const [branch, setBranch] = useState(initialBranch)
  const [requested, setRequested] = useState(initialBranch)
  const [rotated, setRotated] = useState(false)
  const [draft, setDraft] = useState("")
  const branches = [
    <Suspense key="markdown" fallback="Loading">
      <input aria-label="Draft" onChange={(event) => setDraft(event.target.value)} />
      <LazyMessageResponse mode="static">{`查看**图层**详情${draft}`}</LazyMessageResponse>
    </Suspense>,
    <p key="plain" id="plain">
      Plain
    </p>,
    <CodeBlock key="code" language="json" code='{"value": 1}' />,
  ]
  return (
    <>
      <button type="button" onClick={() => setBranch(requested)}>
        Accept {requested + 1}
      </button>
      <button type="button" onClick={() => setRotated(!rotated)}>
        Rotate
      </button>
      <MessageBranch branch={branch} onBranchChange={setRequested}>
        <MessageBranchContent>
          {rotated ? [branches[2], branches[0], branches[1]] : branches}
        </MessageBranchContent>
        <MessageBranchSelector>
          <MessageBranchPrevious />
          <MessageBranchPage />
          <MessageBranchNext />
        </MessageBranchSelector>
      </MessageBranch>
    </>
  )
}
