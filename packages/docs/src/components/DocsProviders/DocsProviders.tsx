"use client"

import { ConfirmProvider } from "@registry/ui/confirm-dialog"
import type { ReactNode } from "react"

export function DocsProviders({ children }: { children: ReactNode }) {
  return <ConfirmProvider>{children}</ConfirmProvider>
}
