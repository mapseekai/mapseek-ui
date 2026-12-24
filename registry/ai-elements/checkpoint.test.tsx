import { renderToStaticMarkup } from "react-dom/server"
import { expect, it } from "vitest"
import { Checkpoint, CheckpointIcon, CheckpointTrigger } from "./checkpoint"

it("renders a checkpoint divider with icon and restore action", () => {
  const html = renderToStaticMarkup(
    <Checkpoint>
      <CheckpointIcon />
      <CheckpointTrigger>Restore checkpoint</CheckpointTrigger>
    </Checkpoint>,
  )

  expect(html).toContain('data-slot="checkpoint"')
  expect(html).toContain('data-slot="checkpoint-icon"')
  expect(html).toContain('data-slot="checkpoint-trigger"')
  expect(html).toContain("Restore checkpoint")
})
