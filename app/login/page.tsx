import Link from "next/link"
import { redirect } from "next/navigation"
import { getSession } from "@/lib/auth"
import { LoginForm } from "@/components/login-form"
import { ThemeToggle } from "@/components/theme-toggle"
import { CheckCircle2 } from "lucide-react"

export default async function LoginPage() {
  const session = await getSession()

  if (session) {
    redirect("/dashboard")
  }

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-background via-background to-muted/20">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>

      <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
        <div className="mx-auto w-full max-w-md space-y-8 animate-fade-in-up">
          <div className="flex flex-col items-center space-y-4 text-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <CheckCircle2 className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-2xl">TaskFlow</span>
            </Link>

            <div className="space-y-2">
              <h1 className="text-3xl font-bold">Bon retour !</h1>
              <p className="text-muted-foreground">Connectez-vous à votre compte pour continuer</p>
            </div>
          </div>

          <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm p-8 shadow-medium">
            <LoginForm />
          </div>

          <div className="text-center space-y-4">
            <p className="text-sm text-muted-foreground">
              Vous n'avez pas de compte ?{" "}
              <Link href="/register" className="font-medium text-primary hover:underline">
                Créer un compte
              </Link>
            </p>
            <p className="text-sm">
              <Link href="/forgot-password" className="font-medium text-primary hover:underline">
                Mot de passe oublié ?
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
