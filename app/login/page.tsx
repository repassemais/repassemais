"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Eye, EyeOff, Car, Mail, Lock, User, Building } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import FadeIn from "@/components/animations/fade-in"

// Usuários pré-definidos para demonstração
const predefinedUsers = {
  "admin@repassemais.com": {
    id: "1",
    name: "Carlos Administrador",
    email: "admin@repassemais.com",
    role: "admin",
    company: "Repasse Mais",
    avatar: "/placeholder.svg?height=40&width=40&text=CA"
  },
  "lojista@repassemais.com": {
    id: "2",
    name: "João Silva",
    email: "lojista@repassemais.com",
    role: "dealer",
    company: "Silva Veículos",
    avatar: "/placeholder.svg?height=40&width=40&text=JS"
  },
  "mecanico@repassemais.com": {
    id: "3",
    name: "Pedro Mecânico",
    email: "mecanico@repassemais.com",
    role: "mechanic",
    company: "Auto Center Premium",
    avatar: "/placeholder.svg?height=40&width=40&text=PM"
  },
  "cliente@repassemais.com": {
    id: "4",
    name: "Maria Cliente",
    email: "cliente@repassemais.com",
    role: "customer",
    company: "",
    avatar: "/placeholder.svg?height=40&width=40&text=MC"
  }
}

export default function LoginPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [loginError, setLoginError] = useState("")
  
  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  })

  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
    company: "",
    phone: ""
  })

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setLoginError("")
    
    // Verificar se o usuário existe nos usuários pré-definidos
    const user = predefinedUsers[loginData.email as keyof typeof predefinedUsers]
    
    if (user && loginData.password === "123456") {
      localStorage.setItem("user", JSON.stringify(user))
      
      // Redirecionar baseado no tipo de usuário
      switch (user.role) {
        case "admin":
          router.push("/dashboard/admin")
          break
        case "dealer":
          router.push("/dashboard/dealer")
          break
        case "mechanic":
          router.push("/dashboard/mechanic")
          break
        case "customer":
          router.push("/dashboard/customer")
          break
        default:
          router.push("/dashboard")
      }
    } else {
      setLoginError("Email ou senha incorretos")
    }
    
    setIsLoading(false)
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    if (registerData.password !== registerData.confirmPassword) {
      setLoginError("As senhas não coincidem")
      setIsLoading(false)
      return
    }
    
    // Simular registro
    setTimeout(() => {
      const newUser = {
        id: Date.now().toString(),
        name: registerData.name,
        email: registerData.email,
        role: registerData.role,
        company: registerData.company,
        avatar: `/placeholder.svg?height=40&width=40&text=${registerData.name.charAt(0)}`
      }
      
      localStorage.setItem("user", JSON.stringify(newUser))
      
      // Redirecionar baseado no tipo de usuário
      switch (newUser.role) {
        case "admin":
          router.push("/dashboard/admin")
          break
        case "dealer":
          router.push("/dashboard/dealer")
          break
        case "mechanic":
          router.push("/dashboard/mechanic")
          break
        case "customer":
          router.push("/dashboard/customer")
          break
        default:
          router.push("/dashboard")
      }
    }, 1500)
  }

  const handleQuickLogin = (email: string) => {
    setLoginData({ email, password: "123456" })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[url('/images/hero-bg.png')] opacity-10" />
      
      <FadeIn className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-2xl">
              <Car className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Repasse Mais</h1>
          <p className="text-gray-300">Acesse sua conta ou crie uma nova</p>
        </div>

        {/* Quick Login Buttons */}
        <div className="mb-6 space-y-2">
          <p className="text-center text-gray-300 text-sm mb-3">Acesso rápido para demonstração:</p>
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuickLogin("admin@repassemais.com")}
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              Admin
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuickLogin("lojista@repassemais.com")}
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              Lojista
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuickLogin("mecanico@repassemais.com")}
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              Mecânico
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuickLogin("cliente@repassemais.com")}
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              Cliente
            </Button>
          </div>
          <p className="text-center text-gray-400 text-xs">Senha: 123456</p>
        </div>

        <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-sm">
          <CardContent className="p-0">
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 rounded-none rounded-t-lg">
                <TabsTrigger value="login" className="rounded-none rounded-tl-lg">Entrar</TabsTrigger>
                <TabsTrigger value="register" className="rounded-none rounded-tr-lg">Cadastrar</TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="p-6 space-y-4">
                <form onSubmit={handleLogin} className="space-y-4">
                  {loginError && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                      {loginError}
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="email">E-mail</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="seu@email.com"
                        className="pl-10"
                        value={loginData.email}
                        onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Senha</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Sua senha"
                        className="pl-10 pr-10"
                        value={loginData.password}
                        onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute right-0 top-0 h-full px-3"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <Link href="/forgot-password" className="text-sm text-orange-600 hover:text-orange-700">
                      Esqueceu a senha?
                    </Link>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
                    disabled={isLoading}
                  >
                    {isLoading ? "Entrando..." : "Entrar"}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="register" className="p-6 space-y-4">
                <form onSubmit={handleRegister} className="space-y-4">
                  {loginError && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                      {loginError}
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nome</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="name"
                          placeholder="Seu nome"
                          className="pl-10"
                          value={registerData.name}
                          onChange={(e) => setRegisterData({...registerData, name: e.target.value})}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="role">Tipo de Conta</Label>
                      <Select value={registerData.role} onValueChange={(value) => setRegisterData({...registerData, role: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="dealer">Lojista</SelectItem>
                          <SelectItem value="mechanic">Mecânico</SelectItem>
                          <SelectItem value="customer">Cliente</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-email">E-mail</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="register-email"
                        type="email"
                        placeholder="seu@email.com"
                        className="pl-10"
                        value={registerData.email}
                        onChange={(e) => setRegisterData({...registerData, email: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  {(registerData.role === "dealer" || registerData.role === "mechanic") && (
                    <div className="space-y-2">
                      <Label htmlFor="company">Empresa</Label>
                      <div className="relative">
                        <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="company"
                          placeholder="Nome da empresa"
                          className="pl-10"
                          value={registerData.company}
                          onChange={(e) => setRegisterData({...registerData, company: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="register-password">Senha</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="register-password"
                          type="password"
                          placeholder="Sua senha"
                          className="pl-10"
                          value={registerData.password}
                          onChange={(e) => setRegisterData({...registerData, password: e.target.value})}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirm-password">Confirmar</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="confirm-password"
                          type="password"
                          placeholder="Confirme a senha"
                          className="pl-10"
                          value={registerData.confirmPassword}
                          onChange={(e) => setRegisterData({...registerData, confirmPassword: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
                    disabled={isLoading}
                  >
                    {isLoading ? "Criando conta..." : "Criar Conta"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <div className="text-center mt-6">
          <Link href="/" className="text-gray-300 hover:text-white transition-colors">
            ← Voltar para o site
          </Link>
        </div>
      </FadeIn>
    </div>
  )
}
