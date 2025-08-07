"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { HatchIcon, SUVIcon, CoupeIcon, SedanIcon, PickupIcon, MinivanIcon } from "@/components/car-type-icons"
import FadeIn from "@/components/animations/fade-in"
import StaggerContainer from "@/components/animations/stagger-container"
import FloatingElement from "@/components/animations/floating-element"
import { carBrands } from "@/lib/mock-data"
import { ArrowRight, CheckCircle, DollarSign, Headphones, Sparkles, TrendingUp, Zap } from 'lucide-react'

const carTypes = [
  { name: "Hatch", icon: HatchIcon },
  { name: "SUV", icon: SUVIcon },
  { name: "Coupé", icon: CoupeIcon },
  { name: "Sedan", icon: SedanIcon },
  { name: "Caminhonete", icon: PickupIcon },
  { name: "Minivan", icon: MinivanIcon },
]

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("Todos")
  const [selectedBrand, setSelectedBrand] = useState("")
  const [selectedModel, setSelectedModel] = useState("")
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const tabs = ["Todos", "Repasse", "Usado"]

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900" />
          <Image 
            src="/images/hero-bg.png" 
            alt="Carro moderno" 
            fill 
            className="object-cover opacity-30" 
            priority 
          />
          
          {/* Animated Gradient Overlay */}
          <div 
            className="absolute inset-0 opacity-30"
            style={{
              background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255,165,0,0.15), transparent 40%)`,
            }}
          />
          
          {/* Floating Particles */}
          <div className="absolute inset-0">
            {[...Array(20)].map((_, i) => (
              <FloatingElement
                key={i}
                intensity={Math.random() * 20 + 10}
                speed={Math.random() * 2 + 1}
                className="absolute"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
              >
                <div 
                  className="w-2 h-2 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full opacity-60"
                  style={{
                    animationDelay: `${Math.random() * 2}s`,
                  }}
                />
              </FloatingElement>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <FadeIn delay={0.2}>
            <div className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500/20 to-orange-600/20 backdrop-blur-sm border border-orange-500/30 rounded-full text-orange-300 text-sm font-medium">
                <Sparkles className="h-4 w-4" />
                Mais de 10.000 carros disponíveis
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
              Encontre o{" "}
              <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                carro perfeito
              </span>
              <br />
              para você
            </h1>
          </FadeIn>

          <FadeIn delay={0.6}>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Veja nossa variedade de veículos com os{" "}
              <span className="text-orange-400 font-semibold">melhores preços</span> do mercado
            </p>
          </FadeIn>

          <FadeIn delay={0.8}>
            {/* Tabs */}
            <div className="flex justify-center mb-12">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-2 inline-flex border border-white/20">
                {tabs.map((tab, index) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 ${
                      activeTab === tab
                        ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/25 scale-105"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                    }`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={1.0}>
            {/* Search Form */}
            <div className="max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="relative group">
                    <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                      <SelectTrigger className="h-14 bg-white/90 backdrop-blur-sm border-0 rounded-2xl text-gray-700 font-medium shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                        <SelectValue placeholder="Digite a marca do carro" />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl border-0 shadow-2xl">
                        {carBrands.map((brand) => (
                          <SelectItem key={brand} value={brand} className="rounded-xl">
                            {brand}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="relative group">
                    <Select value={selectedModel} onValueChange={setSelectedModel}>
                      <SelectTrigger className="h-14 bg-white/90 backdrop-blur-sm border-0 rounded-2xl text-gray-700 font-medium shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                        <SelectValue placeholder="Digite o modelo do carro" />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl border-0 shadow-2xl">
                        <SelectItem value="corolla" className="rounded-xl">Corolla</SelectItem>
                        <SelectItem value="civic" className="rounded-xl">Civic</SelectItem>
                        <SelectItem value="jetta" className="rounded-xl">Jetta</SelectItem>
                        <SelectItem value="onix" className="rounded-xl">Onix</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button className="h-14 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-lg rounded-2xl shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/40 transition-all duration-300 hover:scale-105 group">
                    VER OFERTAS
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Scroll Indicator */}
        <FadeIn delay={1.5} className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="flex flex-col items-center text-white/60">
            <span className="text-sm mb-2">Role para baixo</span>
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce" />
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Car Types Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,165,0,0.05),transparent_50%)]" />
        
        <div className="container mx-auto px-4 relative">
          <FadeIn delay={0.2}>
            <div className="text-center mb-16">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full text-orange-600 text-sm font-medium mb-4">
                <Zap className="h-4 w-4" />
                Escolha seu estilo
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Escolha o tipo de{" "}
                <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                  carroceria
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Encontre o veículo ideal para seu estilo de vida
              </p>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {carTypes.map((type, index) => (
              <div key={type.name} className="flex flex-col items-center group cursor-pointer">
                <div className="relative">
                  <div className="w-24 h-24 bg-white rounded-3xl shadow-lg flex items-center justify-center mb-4 group-hover:shadow-2xl group-hover:shadow-orange-500/20 transition-all duration-500 group-hover:scale-110 group-hover:-translate-y-2">
                    <type.icon className="w-14 h-14 text-gray-700 group-hover:text-orange-500 transition-all duration-300" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl opacity-0 group-hover:opacity-10 transition-all duration-300 scale-110" />
                </div>
                <span className="text-gray-700 font-semibold group-hover:text-orange-500 transition-all duration-300 text-center">
                  {type.name}
                </span>
              </div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,165,0,0.05),transparent_50%)]" />
        
        <div className="container mx-auto px-4 relative">
          <FadeIn delay={0.2}>
            <div className="text-center mb-16">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-100 to-orange-50 rounded-full text-orange-600 text-sm font-medium mb-4">
                <TrendingUp className="h-4 w-4" />
                Por que escolher a gente?
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                A melhor experiência em{" "}
                <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                  compra de carros
                </span>
              </h2>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: CheckCircle,
                title: "Carros Verificados",
                description: "Todos os veículos passam por uma rigorosa verificação antes de serem anunciados",
                color: "from-green-500 to-green-600",
                bgColor: "from-green-500/10 to-green-600/10",
              },
              {
                icon: DollarSign,
                title: "Melhores Preços",
                description: "Encontre os melhores preços do mercado com nossa plataforma de comparação",
                color: "from-orange-500 to-orange-600",
                bgColor: "from-orange-500/10 to-orange-600/10",
              },
              {
                icon: Headphones,
                title: "Suporte Completo",
                description: "Nossa equipe está sempre pronta para ajudar você em todo o processo",
                color: "from-blue-500 to-blue-600",
                bgColor: "from-blue-500/10 to-blue-600/10",
              },
            ].map((feature, index) => (
              <div key={feature.title} className="group">
                <div className="relative p-8 rounded-3xl bg-gradient-to-br from-white to-gray-50 border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                  <div className={`w-16 h-16 bg-gradient-to-r ${feature.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className={`w-8 h-8 bg-gradient-to-r ${feature.color} bg-clip-text text-transparent`} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-orange-500 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                  <div className={`absolute inset-0 bg-gradient-to-r ${feature.bgColor} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`} />
                </div>
              </div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <FloatingElement
              key={i}
              intensity={Math.random() * 30 + 15}
              speed={Math.random() * 1.5 + 0.5}
              className="absolute"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            >
              <div 
                className="w-1 h-1 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full opacity-40"
                style={{
                  animationDelay: `${Math.random() * 3}s`,
                }}
              />
            </FloatingElement>
          ))}
        </div>

        <div className="container mx-auto px-4 relative">
          <FadeIn delay={0.2}>
            <div className="text-center text-white max-w-4xl mx-auto">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-orange-300 text-sm font-medium mb-6">
                <Sparkles className="h-4 w-4" />
                Comece agora
              </span>
              <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Pronto para encontrar seu{" "}
                <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                  próximo carro?
                </span>
              </h2>
              <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed">
                Junte-se a milhares de pessoas que já encontraram o carro ideal
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button size="lg" className="h-16 px-12 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-lg rounded-2xl shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/40 transition-all duration-300 hover:scale-105 group">
                  Ver Todos os Carros
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-16 px-12 border-2 border-white/30 text-white hover:bg-white hover:text-gray-900 font-bold text-lg rounded-2xl backdrop-blur-sm transition-all duration-300 hover:scale-105 bg-transparent"
                >
                  Anunciar Meu Carro
                </Button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
