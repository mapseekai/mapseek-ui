"use client"

import { IconAlertTriangle, IconTrash } from "@tabler/icons-react"
import * as React from "react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/registry/ui/alert-dialog"

export interface ConfirmOptions {
  title: React.ReactNode
  description?: React.ReactNode
  confirmText?: string
  cancelText?: string
  variant?: "default" | "destructive"
}

type PendingConfirm = {
  options: ConfirmOptions
  resolve: (value: boolean) => void
}

type ConfirmFn = (options: ConfirmOptions) => Promise<boolean>

const ConfirmContext = React.createContext<ConfirmFn | null>(null)

function ConfirmProvider({ children }: { children: React.ReactNode }) {
  const [pending, setPending] = React.useState<PendingConfirm | null>(null)
  const pendingRef = React.useRef<PendingConfirm | null>(null)

  // Mirror state into a ref in an effect (not during render) so the
  // concurrency guard in `confirm` and the late-open handler in `close`
  // can read the latest pending value without forcing the callbacks to
  // depend on it.
  React.useEffect(() => {
    pendingRef.current = pending
  }, [pending])

  React.useEffect(() => {
    return () => {
      pendingRef.current?.resolve(false)
      pendingRef.current = null
    }
  }, [])

  const confirm = React.useCallback<ConfirmFn>((options) => {
    // Concurrency guard: if another confirm is still open, resolve it false
    // first so the previous awaiter does not leak.
    const prev = pendingRef.current
    if (prev) {
      prev.resolve(false)
    }
    return new Promise<boolean>((resolve) => {
      const next: PendingConfirm = { options, resolve }
      pendingRef.current = next
      setPending(next)
    })
  }, [])

  const close = React.useCallback((value: boolean) => {
    const current = pendingRef.current
    if (!current) return
    pendingRef.current = null
    current.resolve(value)
    setPending(null)
  }, [])

  const options = pending?.options
  const isDestructive = options?.variant === "destructive"

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}
      <AlertDialog
        open={pending !== null}
        onOpenChange={(open) => {
          if (!open) close(false)
        }}
      >
        {options && (
          <AlertDialogContent data-slot="confirm-dialog-content">
            <AlertDialogHeader>
              <AlertDialogTitle className="flex items-center gap-2">
                {isDestructive && (
                  <IconAlertTriangle
                    aria-hidden="true"
                    size={16}
                    stroke={1.8}
                    className="shrink-0 text-destructive"
                  />
                )}
                <span>{options.title}</span>
              </AlertDialogTitle>
              {options.description && (
                <AlertDialogDescription>{options.description}</AlertDialogDescription>
              )}
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel size="sm" onClick={() => close(false)}>
                {options.cancelText ?? "Cancel"}
              </AlertDialogCancel>
              <AlertDialogAction
                variant={isDestructive ? "destructive" : "default"}
                size="sm"
                onClick={() => close(true)}
              >
                {isDestructive && (
                  <IconTrash
                    aria-hidden="true"
                    size={14}
                    stroke={1.8}
                    className="-ms-0.5 shrink-0"
                  />
                )}
                {options.confirmText ?? (isDestructive ? "Delete" : "Confirm")}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        )}
      </AlertDialog>
    </ConfirmContext.Provider>
  )
}

function useConfirm(): ConfirmFn {
  const ctx = React.useContext(ConfirmContext)
  if (!ctx) {
    throw new Error("useConfirm must be used within <ConfirmProvider>")
  }
  return ctx
}

export { ConfirmProvider, useConfirm }
