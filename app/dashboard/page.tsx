"use client"

import { useState, useEffect } from "react"
import { Car, TrendingUp, DollarSign, Users, Gavel, MessageSquare, Plus, Eye, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import FadeIn from "@/components/animations/fade-in"
import StaggerContainer from "@/components/animations/stagger-container"
import { formatPrice } from "@/lib/utils"

// Mock user data
const mockUser = {
  id: "1",
  name: "João Silva",
  email: "joao@exemplo.com",
  role: "dealer" as const,
  avatar: "/placeholder.svg?height=40&width=40",
  company: "Silva Veículos",
  createdAt: new Date()
}

const mockStats = {
  totalVehicles: 45,
  totalSales: 12,
  totalRevenue: 850000,
  activeAuctions: 8,
  pendingMessages: 3,
  monthlyGrowth: 15.3
}

const mockRecentSales = [
  { id: "1", vehicle: "Toyota Corolla 2022", price: 89000, buyer: "Maria Santos", date: "2024-01-15" },
  { id: "2", vehicle: "Honda Civic 2021", price: 95000, buyer: "Pedro Lima", date: "2024-01-14" },
  { id: "3", vehicle: "VW Jetta 2020", price: 78000, buyer: "Ana Costa", date: "2024-01-13" },
]

const mockActiveAuctions = [
  { id: "1", vehicle: "BMW X3 2023", currentBid: 180000, bids: 12, endTime: "2h 30m" },
  { id: "2", vehicle: "Audi A4 2022", currentBid: 165000, bids: 8, endTime: "5h 15m" },
  { id: "3", vehicle: "Mercedes C200 2021", currentBid: 145000, bids: 15, endTime: "1d 2h" },
]

export default function DashboardPage() {
  const [user] = useState(mockUser)
  const [stats] = useState(mockStats)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-6 space-y-6">
        {/* Header */}
        <FadeIn>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Bem-vindo, {user.name}! 👋
              </h1>
              <p className="text-gray-600 mt-1">
                Aqui está um resumo do seu negócio hoje
              </p>
            </div>
            <div className="flex gap-3">
              <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700">
                <Plus className="h-4 w-4 mr-2" />
                Cadastrar Veículo
              </Button>
              <Button variant="outline">
                <Gavel className="h-4 w-4 mr-2" />
                Criar Leilão
              </Button>
            </div>
          </div>
        </FadeIn>

        {/* Stats Cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Total de Veículos",
              value: stats.totalVehicles,
              icon: Car,
              color: "from-blue-500 to-blue-600",
              bgColor: "from-blue-500/10 to-blue-600/10",
              change: "+12%",
              positive: true
            },
            {
              title: "Vendas do Mês",
              value: stats.totalSales,
              icon: TrendingUp,
              color: "from-green-500 to-green-600",
              bgColor: "from-green-500/10 to-green-600/10",
              change: "+8%",
              positive: true
            },
            {
              title: "Receita Total",
              value: formatPrice(stats.totalRevenue),
              icon: DollarSign,
              color: "from-orange-500 to-orange-600",
              bgColor: "from-orange-500/10 to-orange-600/10",
              change: "+15.3%",
              positive: true
            },
            {
              title: "Leilões Ativos",
              value: stats.activeAuctions,
              icon: Gavel,
              color: "from-purple-500 to-purple-600",
              bgColor: "from-purple-500/10 to-purple-600/10",
              change: "+3",
              positive: true
            }
          ].map((stat, index) => (
            <Card key={stat.title} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <div className="flex items-center mt-2">
                      {stat.positive ? (
                        <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
                      ) : (
                        <ArrowDownRight className="h-4 w-4 text-red-500 mr-1" />
                      )}
                      <span className={`text-sm font-medium ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                        {stat.change}
                      </span>
                      <span className="text-sm text-gray-500 ml-1">vs mês anterior</span>
                    </div>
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
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4 mr-2" />
                    Ver Todas
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockRecentSales.map((sale, index) => (
                    <div key={sale.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{sale.vehicle}</p>
                        <p className="text-sm text-gray-600">Comprador: {sale.buyer}</p>
                        <p className="text-xs text-gray-500">{sale.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-green-600">{formatPrice(sale.price)}</p>
                        <Badge variant="secondary" className="bg-green-100 text-green-700">
                          Vendido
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
                  <Button variant="ghost" size="sm">
                    <Gavel className="h-4 w-4 mr-2" />
                    Ver Todos
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockActiveAuctions.map((auction, index) => (
                    <div key={auction.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{auction.vehicle}</p>
                        <p className="text-sm text-gray-600">{auction.bids} lances</p>
                        <p className="text-xs text-gray-500">Termina em: {auction.endTime}</p>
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

        {/* Quick Actions */}
        <FadeIn delay={0.8}>
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Ações Rápidas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button className="h-20 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 flex-col gap-2">
                  <Car className="h-6 w-6" />
                  Cadastrar Veículo
                </Button>
                <Button className="h-20 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 flex-col gap-2">
                  <Gavel className="h-6 w-6" />
                  Criar Leilão
                </Button>
                <Button className="h-20 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 flex-col gap-2">
                  <MessageSquare className="h-6 w-6" />
                  Chat ({stats.pendingMessages})
                </Button>
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </div>
  )
}
