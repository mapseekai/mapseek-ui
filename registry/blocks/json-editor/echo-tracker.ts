const maxRecentKeys = 8
const chunkSize = 8192
const minChunkSize = chunkSize / 2

type EchoKey = string | { readonly length: number; readonly chunks: readonly string[] }

interface Echo {
  readonly key: EchoKey
  readonly revision: number
  readonly ambiguous: boolean
  acknowledged: boolean
}

function matchesKey(saved: EchoKey, key: string | undefined): boolean {
  if (typeof saved !== "object") return saved === key
  if (key?.length !== saved.length) return false

  let offset = 0
  for (const chunk of saved.chunks) {
    if (key.slice(offset, offset + chunk.length) !== chunk) return false
    offset += chunk.length
  }
  return true
}

function hasCommonChunk(key: string, previous: EchoKey): boolean {
  if (typeof previous === "string") {
    if (key.slice(-chunkSize) === previous.slice(-chunkSize)) return true
    for (let end = chunkSize; end <= Math.min(previous.length, key.length); end += chunkSize) {
      if (key.slice(end - chunkSize, end) === previous.slice(end - chunkSize, end)) return true
    }
    return false
  }
  return previous.chunks.some((chunk, index) => {
    const offset = index * chunkSize
    return key.slice(offset, offset + chunk.length) === chunk
  })
}

function storeKey(key: string, previous: EchoKey | undefined): EchoKey {
  if (key.length <= chunkSize) return key

  const oldChunks = typeof previous === "object" ? previous.chunks : []
  let prefixCount = 0
  let start = 0
  for (const chunk of oldChunks) {
    if (key.slice(start, start + chunk.length) !== chunk) break
    start += chunk.length
    prefixCount++
  }

  let suffixIndex = oldChunks.length
  let end = key.length
  while (suffixIndex > prefixCount) {
    const chunk = oldChunks[suffixIndex - 1]
    if (end - chunk.length < start || key.slice(end - chunk.length, end) !== chunk) break
    end -= chunk.length
    suffixIndex--
  }

  if (
    prefixCount === 0 &&
    suffixIndex === oldChunks.length &&
    previous &&
    previous.length > chunkSize &&
    !hasCommonChunk(key, previous)
  ) {
    return key
  }

  // Borrow a neighbor for short edits so every retained block stays at least half full.
  if (end > start && end - start < minChunkSize) {
    if (suffixIndex < oldChunks.length) {
      end += oldChunks[suffixIndex].length
      suffixIndex++
    } else {
      prefixCount--
      start -= oldChunks[prefixCount].length
    }
  }

  const chunks = oldChunks.slice(0, prefixCount)
  if (start < end) {
    // Substrings can keep the full serialized document alive.
    const units = new Array<number>(Math.min(chunkSize, end - start))
    for (let offset = start; offset < end; offset += units.length) {
      const left = end - offset
      units.length =
        left > chunkSize && left < chunkSize + minChunkSize
          ? minChunkSize
          : Math.min(chunkSize, left)
      const aligned = oldChunks[chunks.length]
      if (aligned && key.slice(offset, offset + units.length) === aligned) {
        chunks.push(aligned)
        continue
      }
      for (let index = 0; index < units.length; index++) {
        units[index] = key.charCodeAt(offset + index)
      }
      chunks.push(String.fromCharCode(...units))
    }
  }
  for (let index = suffixIndex; index < oldChunks.length; index++) {
    chunks.push(oldChunks[index])
  }
  return { length: key.length, chunks }
}

export function createEchoTracker() {
  const bindings = new WeakMap<object, Echo | null>()
  const recent: Echo[] = []

  return {
    record(parsed: unknown, revision: number) {
      const key = JSON.stringify(parsed)
      const index = recent.findIndex((echo) => matchesKey(echo.key, key))
      const previous = recent[index]
      const ambiguous = !!previous && (previous.ambiguous || previous.revision !== revision)
      const echo = {
        key: previous?.key ?? storeKey(key, recent[0]?.key),
        revision,
        ambiguous,
        acknowledged: false,
      }
      if (typeof parsed === "object" && parsed !== null) {
        bindings.set(parsed, echo)
      }

      if (index >= 0) recent.splice(index, 1)
      recent.unshift(echo)
      if (recent.length > maxRecentKeys) recent.pop()
    },
    take(value: unknown, key: string): { revision: number } | "replay" | undefined {
      const identity = typeof value === "object" && value !== null ? value : undefined
      const binding = identity && bindings.get(identity)
      // A normalized object must not later bind to an unrelated edit with the same content.
      if (binding === null) return undefined
      if (identity && binding && !matchesKey(binding.key, key)) {
        bindings.set(identity, null)
        // A delayed copy must not undo the parent's normalization.
        binding.acknowledged = true
        return undefined
      }

      const index = binding ? -1 : recent.findIndex((echo) => matchesKey(echo.key, key))
      const echo = binding ?? recent[index]
      if (!echo) return undefined
      if (!binding && echo.ambiguous) return "replay"
      if (identity) {
        if (!binding) bindings.set(identity, echo)
        if (echo.acknowledged) return "replay"
        echo.acknowledged = true
      } else {
        recent.splice(index, 1)
      }
      return { revision: echo.revision }
    },
  }
}
