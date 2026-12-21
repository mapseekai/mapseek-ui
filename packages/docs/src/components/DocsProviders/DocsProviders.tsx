"use client"

import { ConfirmProvider } from "@registry/ui/confirm-dialog"
import { Toaster as BaseUIToaster } from "@registry/ui/toast"
import type { ReactNode } from "react"

export function DocsProviders({ children }: { children: ReactNode }) {
  return (
    <ConfirmProvider>
      {children}
      <BaseUIToaster />
    </ConfirmProvider>
  )
}
