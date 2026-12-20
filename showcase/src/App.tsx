import { useEffect } from "react"

export function App() {
  useEffect(() => {
    window.location.replace("/")
  }, [])

  return (
    <main className="flex min-h-[100dvh] items-center justify-center bg-background p-6 text-foreground">
      <p className="font-mono text-sm text-muted-foreground">
        已整合至主文档站，请访问 <a href="/">/components</a> 查看组件展示与 API 参数。
      </p>
    </main>
  )
}
