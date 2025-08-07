"use client"

import { useState } from "react"
import { Users, Car, TrendingUp, DollarSign, Wrench, Building, BarChart3, Shield, AlertTriangle, CheckCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import FadeIn from "@/components/animations/fade-in"
import StaggerContainer from "@/components/animations/stagger-container"
import { formatPrice } from "@/lib/utils"

const mockAdminData = {
  totalUsers: 1250,
  totalDealers: 85,
  totalMechanics: 42,
  totalCustomers: 1123,
  totalVehicles: 3450,
  totalSales: 245,
  monthlyRevenue: 2850000,
  platformFee: 142500,
  recentUsers: [
    {
      id: "1",
      name: "Silva Veículos",
      email: "contato@silvaveiculos.com",
      type: "dealer",
      joinDate: "2024-01-15",
      status: "active",
      vehicles: 25,
      sales: 8
    },
    {
      id: "2",
      name: "Auto Center Premium",
      email: "contato@autopremium.com",
      type: "mechanic",
      joinDate: "2024-01-14",
      status: "pending",
      services: 15,
      rating: 4.8
    },
    {
      id: "3",
      name: "Maria Santos",
      email: "maria@email.com",
      type: "customer",
      joinDate: "2024-01-13",
      status: "active",
      purchases: 2,
      spent: 180000
    }
  ],
  systemHealth: {
    uptime: 99.9,
    responseTime: 245,
    errorRate: 0.1,
    activeConnections: 1250
  },
  topDealers: [
    { name: "Silva Veículos", sales: 45, revenue: 2850000 },
    { name: "Premium Motors", sales: 38, revenue: 2400000 },
    { name: "Elite Veículos", sales: 32, revenue: 2100000 }
  ],
  recentTransactions: [
    {
      id: "1",
      type: "sale",
      dealer: "Silva Veículos",
      vehicle: "Toyota Corolla 2022",
      amount: 89000,
      fee: 4450,
      date: "2024-01-15"
    },
    {
      id: "2",
      type: "auction",
      dealer: "Premium Motors",
      vehicle: "Honda Civic 2021",
      amount: 95000,
      fee: 4750,
      date: "2024-01-14"
    }
  ]
}

export default function AdminDashboard() {
  const [selectedTab, setSelectedTab] = useState("overview")

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="space-y-6">
        {/* Header */}
        <FadeIn>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-xl flex items-center justify-center">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Painel Administrativo</h1>
                <p className="text-gray-600">Visão geral da plataforma Repasse Mais</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline">
                <BarChart3 className="h-4 w-4 mr-2" />
                Relatórios
              </Button>
              <Button className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700">
                <Users className="h-4 w-4 mr-2" />
                Gerenciar Usuários
              </Button>
            </div>
          </div>
        </FadeIn>

        {/* Stats Cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Total de Usuários",
              value: mockAdminData.totalUsers.toLocaleString(),
              icon: Users,
              color: "from-blue-500 to-blue-600",
              bgColor: "from-blue-500/10 to-blue-600/10",
              change: "+12%",
              positive: true
            },
            {
              title: "Veículos na Plataforma",
              value: mockAdminData.totalVehicles.toLocaleString(),
              icon: Car,
              color: "from-green-500 to-green-600",
              bgColor: "from-green-500/10 to-green-600/10",
              change: "+8%",
              positive: true
            },
            {
              title: "Receita da Plataforma",
              value: formatPrice(mockAdminData.monthlyRevenue),
              icon: DollarSign,
              color: "from-orange-500 to-orange-600",
              bgColor: "from-orange-500/10 to-orange-600/10",
              change: "+15.3%",
              positive: true
            },
            {
              title: "Taxa de Comissão",
              value: formatPrice(mockAdminData.platformFee),
              icon: TrendingUp,
              color: "from-purple-500 to-purple-600",
              bgColor: "from-purple-500/10 to-purple-600/10",
              change: "+5%",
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
                      <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                      <span className="text-sm font-medium text-green-600">{stat.change}</span>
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

        {/* User Distribution */}
        <FadeIn delay={0.4}>
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-500" />
                Distribuição de Usuários
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">Lojistas</span>
                    <span className="text-sm font-bold text-blue-600">{mockAdminData.totalDealers}</span>
                  </div>
                  <Progress value={(mockAdminData.totalDealers / mockAdminData.totalUsers) * 100} className="h-2" />
                  <p className="text-xs text-gray-500">
                    {((mockAdminData.totalDealers / mockAdminData.totalUsers) * 100).toFixed(1)}% do total
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">Mecânicos</span>
                    <span className="text-sm font-bold text-green-600">{mockAdminData.totalMechanics}</span>
                  </div>
                  <Progress value={(mockAdminData.totalMechanics / mockAdminData.totalUsers) * 100} className="h-2" />
                  <p className="text-xs text-gray-500">
                    {((mockAdminData.totalMechanics / mockAdminData.totalUsers) * 100).toFixed(1)}% do total
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">Clientes</span>
                    <span className="text-sm font-bold text-orange-600">{mockAdminData.totalCustomers}</span>
                  </div>
                  <Progress value={(mockAdminData.totalCustomers / mockAdminData.totalUsers) * 100} className="h-2" />
                  <p className="text-xs text-gray-500">
                    {((mockAdminData.totalCustomers / mockAdminData.totalUsers) * 100).toFixed(1)}% do total
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* System Health */}
          <FadeIn delay={0.6}>
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-green-500" />
                  Saúde do Sistema
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Uptime</span>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="font-medium">{mockAdminData.systemHealth.uptime}%</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Tempo de Resposta</span>
                    <span className="font-medium">{mockAdminData.systemHealth.responseTime}ms</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Taxa de Erro</span>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="font-medium">{mockAdminData.systemHealth.errorRate}%</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Conexões Ativas</span>
                    <span className="font-medium">{mockAdminData.systemHealth.activeConnections.toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          {/* Top Dealers */}
          <FadeIn delay={0.8}>
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="h-5 w-5 text-orange-500" />
                  Top Lojistas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockAdminData.topDealers.map((dealer, index) => (
                    <div key={dealer.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                          index === 0 ? 'bg-gradient-to-r from-yellow-400 to-yellow-500' :
                          index === 1 ? 'bg-gradient-to-r from-gray-400 to-gray-500' :
                          'bg-gradient-to-r from-orange-400 to-orange-500'
                        }`}>
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{dealer.name}</p>
                          <p className="text-sm text-gray-500">{dealer.sales} vendas</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-green-600">{formatPrice(dealer.revenue)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </div>

        {/* Recent Users */}
        <FadeIn delay={1.0}>
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Usuários Recentes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Nome/Empresa</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Tipo</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Data de Cadastro</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Atividade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockAdminData.recentUsers.map((user) => (
                      <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div>
                            <p className="font-medium text-gray-900">{user.name}</p>
                            <p className="text-sm text-gray-500">{user.email}</p>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <Badge 
                            className={
                              user.type === "dealer" ? "bg-blue-100 text-blue-700" :
                              user.type === "mechanic" ? "bg-green-100 text-green-700" :
                              "bg-orange-100 text-orange-700"
                            }
                          >
                            {user.type === "dealer" ? "Lojista" :
                             user.type === "mechanic" ? "Mecânico" : "Cliente"}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <p className="text-gray-700">{user.joinDate}</p>
                        </td>
                        <td className="py-3 px-4">
                          <Badge 
                            className={
                              user.status === "active" ? "bg-green-100 text-green-700" :
                              user.status === "pending" ? "bg-yellow-100 text-yellow-700" :
                              "bg-red-100 text-red-700"
                            }
                          >
                            {user.status === "active" ? "Ativo" :
                             user.status === "pending" ? "Pendente" : "Inativo"}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          {user.type === "dealer" && (
                            <p className="text-sm text-gray-600">{user.vehicles} veículos, {user.sales} vendas</p>
                          )}
                          {user.type === "mechanic" && (
                            <p className="text-sm text-gray-600">{user.services} serviços, ⭐ {user.rating}</p>
                          )}
                          {user.type === "customer" && (
                            <p className="text-sm text-gray-600">{user.purchases} compras, {formatPrice(user.spent!)}</p>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </div>
  )
}
