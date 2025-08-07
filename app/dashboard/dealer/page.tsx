"use client"

import { useState } from "react"
import Link from "next/link"
import { Car, TrendingUp, DollarSign, Users, Gavel, MessageSquare, Plus, Eye, ArrowUpRight, Wrench, BarChart3 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import FadeIn from "@/components/animations/fade-in"
import StaggerContainer from "@/components/animations/stagger-container"
import { formatPrice } from "@/lib/utils"

const mockDealerData = {
  totalVehicles: 45,
  totalSales: 12,
  totalRevenue: 850000,
  activeAuctions: 8,
  pendingMessages: 3,
  monthlyGrowth: 15.3,
  recentSales: [
    { id: "1", vehicle: "Toyota Corolla 2022", price: 89000, buyer: "Maria Santos", date: "2024-01-15", status: "completed" },
    { id: "2", vehicle: "Honda Civic 2021", price: 95000, buyer: "Pedro Lima", date: "2024-01-14", status: "completed" },
    { id: "3", vehicle: "VW Jetta 2020", price: 78000, buyer: "Ana Costa", date: "2024-01-13", status: "pending" },
  ],
  activeAuctions: [
    { id: "1", vehicle: "BMW X3 2023", currentBid: 180000, bids: 12, endTime: "2h 30m", image: "/placeholder.svg?height=100&width=150&text=BMW+X3" },
    { id: "2", vehicle: "Audi A4 2022", currentBid: 165000, bids: 8, endTime: "5h 15m", image: "/placeholder.svg?height=100&width=150&text=Audi+A4" },
    { id: "3", vehicle: "Mercedes C200 2021", currentBid: 145000, bids: 15, endTime: "1d 2h", image: "/placeholder.svg?height=100&width=150&text=Mercedes+C200" },
  ],
  partnerMechanics: [
    {
      id: "1",
      name: "Auto Center Silva",
      contact: "Carlos Mecânico",
      phone: "(11) 99999-9999",
      specialties: ["Revisão", "Freios", "Suspensão"],
      rating: 4.9,
      services: 25,
      image: "/placeholder.svg?height=60&width=60&text=AC"
    },
    {
      id: "2",
      name: "Oficina Premium",
      contact: "Pedro Santos",
      phone: "(11) 88888-8888",
      specialties: ["Motor", "Câmbio", "Elétrica"],
      rating: 4.7,
      services: 18,
      image: "/placeholder.svg?height=60&width=60&text=OP"
    }
  ],
  recentMessages: [
    {
      id: "1",
      sender: "Maria Santos",
      message: "Olá! Tenho interesse no Corolla. Podemos negociar?",
      time: "10:30",
      unread: true,
      avatar: "/placeholder.svg?height=40&width=40&text=MS"
    },
    {
      id: "2",
      sender: "Pedro Lima",
      message: "O Honda Civic ainda está disponível?",
      time: "09:15",
      unread: true,
      avatar: "/placeholder.svg?height=40&width=40&text=PL"
    },
    {
      id: "3",
      sender: "Ana Costa",
      message: "Obrigada pela negociação!",
      time: "08:45",
      unread: false,
      avatar: "/placeholder.svg?height=40&width=40&text=AC"
    }
  ]
}

export default function DealerDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="space-y-6">
        {/* Header */}
        <FadeIn>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <Car className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Dashboard Lojista</h1>
                <p className="text-gray-600">Silva Veículos - Bem-vindo de volta!</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Link href="/dashboard/vehicles/new">
                <Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Cadastrar Veículo
                </Button>
              </Link>
              <Link href="/dashboard/auctions/create">
                <Button variant="outline">
                  <Gavel className="h-4 w-4 mr-2" />
                  Criar Leilão
                </Button>
              </Link>
            </div>
          </div>
        </FadeIn>

        {/* Stats Cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Meus Veículos",
              value: mockDealerData.totalVehicles,
              icon: Car,
              color: "from-blue-500 to-blue-600",
              bgColor: "from-blue-500/10 to-blue-600/10",
              change: "+5 este mês"
            },
            {
              title: "Vendas do Mês",
              value: mockDealerData.totalSales,
              icon: TrendingUp,
              color: "from-green-500 to-green-600",
              bgColor: "from-green-500/10 to-green-600/10",
              change: "+3 vs mês anterior"
            },
            {
              title: "Receita Total",
              value: formatPrice(mockDealerData.totalRevenue),
              icon: DollarSign,
              color: "from-orange-500 to-orange-600",
              bgColor: "from-orange-500/10 to-orange-600/10",
              change: "+15.3% crescimento"
            },
            {
              title: "Leilões Ativos",
              value: mockDealerData.activeAuctions.length,
              icon: Gavel,
              color: "from-purple-500 to-purple-600",
              bgColor: "from-purple-500/10 to-purple-600/10",
              change: "3 terminando hoje"
            }

          ].map((stat, index) => (
            <Card key={stat.title} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-xs text-gray-500 mt-1">{stat.change}</p>
                  </div>
                  <div className={`w-12 h-12 bg-gradient-to-r ${stat.bgColor} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <stat.icon className={`w-6 h-6 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </StaggerContainer>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Sales */}
          <FadeIn delay={0.4}>
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold">Vendas Recentes</CardTitle>
                  <Link href="/dashboard/sales">
                    <Button variant="ghost" size="sm">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Ver Relatório
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockDealerData.recentSales.map((sale) => (
                    <div key={sale.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{sale.vehicle}</p>
                        <p className="text-sm text-gray-600">Comprador: {sale.buyer}</p>
                        <p className="text-xs text-gray-500">{sale.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-green-600">{formatPrice(sale.price)}</p>
                        <Badge
                          className={
                            sale.status === "completed" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                          }
                        >
                          {sale.status === "completed" ? "Concluída" : "Pendente"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          {/* Active Auctions */}
          <FadeIn delay={0.6}>
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold">Leilões Ativos</CardTitle>
                  <Link href="/dashboard/auctions">
                    <Button variant="ghost" size="sm">
                      <Gavel className="h-4 w-4 mr-2" />
                      Ver Todos
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockDealerData.activeAuctions.map((auction) => (
                    <div key={auction.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <img
                        src={auction.image || "/placeholder.svg"}
                        alt={auction.vehicle}
                        className="w-16 h-12 object-cover rounded"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{auction.vehicle}</p>
                        <p className="text-sm text-gray-600">{auction.bids} lances</p>
                        <p className="text-xs text-orange-600">Termina em: {auction.endTime}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-orange-600">{formatPrice(auction.currentBid)}</p>
                        <Badge className="bg-orange-100 text-orange-700">
                          Ativo
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Partner Mechanics */}
          <FadeIn delay={0.8}>
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <Wrench className="h-5 w-5 text-blue-500" />
                    Mecânicos Parceiros
                  </CardTitle>
                  <Link href="/dashboard/mechanics">
                    <Button variant="ghost" size="sm">
                      <Users className="h-4 w-4 mr-2" />
                      Ver Todos
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockDealerData.partnerMechanics.map((mechanic) => (
                    <div key={mechanic.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={mechanic.image || "/placeholder.svg"} />
                        <AvatarFallback className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                          {mechanic.name.split(" ").map(n => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{mechanic.name}</p>
                        <p className="text-sm text-gray-600">{mechanic.contact}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex items-center gap-1">
                            <span className="text-yellow-500">⭐</span>
                            <span className="text-sm font-medium">{mechanic.rating}</span>
                          </div>
                          <span className="text-sm text-gray-500">•</span>
                          <span className="text-sm text-gray-500">{mechanic.services} serviços</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <MessageSquare className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          {/* Recent Messages */}
          <FadeIn delay={1.0}>
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-green-500" />
                    Mensagens Recentes
                    {mockDealerData.pendingMessages > 0 && (
                      <Badge className="bg-red-500 text-white ml-2">
                        {mockDealerData.pendingMessages}
                      </Badge>
                    )}
                  </CardTitle>
                  <Link href="/dashboard/chat">
                    <Button variant="ghost" size="sm">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Ver Chat
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockDealerData.recentMessages.map((message) => (
                    <div key={message.id} className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${message.unread ? "bg-blue-50 border border-blue-200" : "bg-gray-50 hover:bg-gray-100"
                      }`}>
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={message.avatar || "/placeholder.svg"} />
                        <AvatarFallback className="bg-gradient-to-r from-green-500 to-green-600 text-white">
                          {message.sender.split(" ").map(n => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className={`font-medium ${message.unread ? "text-blue-900" : "text-gray-900"}`}>
                            {message.sender}
                          </p>
                          <span className="text-xs text-gray-500">{message.time}</span>
                        </div>
                        <p className={`text-sm truncate ${message.unread ? "text-blue-700" : "text-gray-600"}`}>
                          {message.message}
                        </p>
                      </div>
                      {message.unread && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </div>

        {/* Quick Actions */}
        <FadeIn delay={1.2}>
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Ações Rápidas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Link href="/dashboard/vehicles/new">
                  <Button className="h-20 w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 flex-col gap-2">
                    <Car className="h-6 w-6" />
                    Cadastrar Veículo
                  </Button>
                </Link>
                <Link href="/dashboard/auctions/create">
                  <Button className="h-20 w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 flex-col gap-2">
                    <Gavel className="h-6 w-6" />
                    Criar Leilão
                  </Button>
                </Link>
                <Link href="/dashboard/chat">
                  <Button className="h-20 w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 flex-col gap-2 relative">
                    <MessageSquare className="h-6 w-6" />
                    Chat
                    {mockDealerData.pendingMessages > 0 && (
                      <Badge className="absolute -top-2 -right-2 bg-red-500 text-white">
                        {mockDealerData.pendingMessages}
                      </Badge>
                    )}
                  </Button>
                </Link>
                <Link href="/dashboard/sales">
                  <Button className="h-20 w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 flex-col gap-2">
                    <BarChart3 className="h-6 w-6" />
                    Relatórios
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </div>
  )
}
