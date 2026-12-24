import { Button } from "@registry/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@registry/ui/card"
import { Input } from "@registry/ui/input"
import { Label } from "@registry/ui/label"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    title: "登录你的账户",
    description: "在下方输入电子邮箱以登录你的账户",
    signUp: "注册",
    email: "电子邮箱",
    password: "密码",
    forgot: "忘记密码？",
    login: "登录",
    loginGoogle: "使用 Google 登录",
  },
  en: {
    title: "Login to your account",
    description: "Enter your email below to login to your account",
    signUp: "Sign Up",
    email: "Email",
    password: "Password",
    forgot: "Forgot your password?",
    login: "Login",
    loginGoogle: "Login with Google",
  },
} as const

export function CardOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <Card className="w-full max-w-sm" data-demo="card-basic">
      <CardHeader>
        <CardTitle>{demoLabels.title}</CardTitle>
        <CardDescription>{demoLabels.description}</CardDescription>
        <CardAction>
          <Button variant="link">{demoLabels.signUp}</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form onSubmit={(event) => event.preventDefault()}>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="card-demo-email">{demoLabels.email}</Label>
              <Input id="card-demo-email" type="email" placeholder="m@example.com" required />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="card-demo-password">{demoLabels.password}</Label>
                <a
                  href="#forgot-password"
                  className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                >
                  {demoLabels.forgot}
                </a>
              </div>
              <Input id="card-demo-password" type="password" required />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter>
        <div className="flex w-full flex-col gap-2">
          <Button type="submit" className="w-full">
            {demoLabels.login}
          </Button>
          <Button variant="outline" className="w-full">
            {demoLabels.loginGoogle}
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}
