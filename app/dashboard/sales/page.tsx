"use client"

import { useState } from "react"
import { BarChart3, TrendingUp, DollarSign, Car, Calendar, Download, Filter } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import FadeIn from "@/components/animations/fade-in"
import StaggerContainer from "@/components/animations/stagger-container"
import { formatPrice } from "@/lib/utils"

// Simulação de dados de vendas
const mockSalesData = {
  totalSales: 45,
  totalRevenue: 2850000,
  averagePrice: 63333,
  monthlyGrowth: 15.3,
  monthlyData: [
    { month: "Jan", sales: 8, revenue: 520000 },
    { month: "Fev", sales: 12, revenue: 780000 },
    { month: "Mar", sales: 15, revenue: 950000 },
    { month: "Abr", sales: 10, revenue: 600000 },
  ],
  topBrands: [
    { brand: "Toyota", count: 12, percentage: 26.7 },
    { brand: "Honda", count: 8, percentage: 17.8 },
    { brand: "Volkswagen", count: 7, percentage: 15.6 },
    { brand: "Chevrolet", count: 6, percentage: 13.3 },
    { brand: "Ford", count: 5, percentage: 11.1 },
  ],
  recentSales: [
    {
      id: "1",
      vehicle: "Toyota Corolla 2022",
      buyer: "Maria Santos",
      price: 89000,
      date: "2024-01-15",
      status: "completed"
    },
    {
      id: "2",
      vehicle: "Honda Civic 2021",
      buyer: "Pedro Lima",
      price: 95000,
      date: "2024-01-14",
      status: "completed"
    },
    {
      id: "3",
      vehicle: "VW Jetta 2020",
      buyer: "Ana Costa",
      price: 78000,
      date: "2024-01-13",
      status: "pending"
    },
  ]
}

export default function SalesPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("month")
  const [selectedYear, setSelectedYear] = useState("2024")

  const maxSales = Math.max(...mockSalesData.monthlyData.map(d => d.sales))
  const maxRevenue = Math.max(...mockSalesData.monthlyData.map(d => d.revenue))

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="space-y-6">
        {/* Header */}
        <FadeIn>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Relatórios de Vendas</h1>
                <p className="text-gray-600">Acompanhe o desempenho das suas vendas</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">Esta Semana</SelectItem>
                  <SelectItem value="month">Este Mês</SelectItem>
                  <SelectItem value="quarter">Trimestre</SelectItem>
                  <SelectItem value="year">Ano</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Exportar
              </Button>
            </div>
          </div>
        </FadeIn>

        {/* Stats Cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Total de Vendas",
              value: mockSalesData.totalSales,
              icon: Car,
              color: "from-blue-500 to-blue-600",
              bgColor: "from-blue-500/10 to-blue-600/10",
              change: "+12%",
              positive: true
            },
            {
              title: "Receita Total",
              value: formatPrice(mockSalesData.totalRevenue),
              icon: DollarSign,
              color: "from-green-500 to-green-600",
              bgColor: "from-green-500/10 to-green-600/10",
              change: "+15.3%",
              positive: true
            },
            {
              title: "Preço Médio",
              value: formatPrice(mockSalesData.averagePrice),
              icon: TrendingUp,
              color: "from-orange-500 to-orange-600",
              bgColor: "from-orange-500/10 to-orange-600/10",
              change: "+8%",
              positive: true
            },
            {
              title: "Crescimento Mensal",
              value: `${mockSalesData.monthlyGrowth}%`,
              icon: Calendar,
              color: "from-purple-500 to-purple-600",
              bgColor: "from-purple-500/10 to-purple-600/10",
              change: "+2.1%",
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
                      <span className="text-sm text-gray-500 ml-1">vs período anterior</span>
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
          {/* Gráfico de Vendas Mensais */}
          <FadeIn delay={0.4}>
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-blue-500" />
                  Vendas por Mês
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockSalesData.monthlyData.map((data, index) => (
                    <div key={data.month} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">{data.month}</span>
                        <div className="text-right">
                          <span className="text-sm font-bold text-gray-900">{data.sales} vendas</span>
                          <p className="text-xs text-gray-500">{formatPrice(data.revenue)}</p>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${(data.sales / maxSales) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          {/* Top Marcas */}
          <FadeIn delay={0.6}>
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Car className="h-5 w-5 text-orange-500" />
                  Marcas Mais Vendidas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockSalesData.topBrands.map((brand, index) => (
                    <div key={brand.brand} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                          index === 0 ? 'bg-gradient-to-r from-yellow-400 to-yellow-500' :
                          index === 1 ? 'bg-gradient-to-r from-gray-400 to-gray-500' :
                          index === 2 ? 'bg-gradient-to-r from-orange-400 to-orange-500' :
                          'bg-gradient-to-r from-blue-400 to-blue-500'
                        }`}>
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{brand.brand}</p>
                          <p className="text-sm text-gray-500">{brand.count} vendas</p>
                        </div>
                      </div>
                      <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                        {brand.percentage}%
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </div>

        {/* Vendas Recentes */}
        <FadeIn delay={0.8}>
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Vendas Recentes</CardTitle>
                <Button variant="ghost" size="sm">
                  Ver Todas
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Veículo</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Comprador</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Valor</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Data</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockSalesData.recentSales.map((sale) => (
                      <tr key={sale.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <p className="font-medium text-gray-900">{sale.vehicle}</p>
                        </td>
                        <td className="py-3 px-4">
                          <p className="text-gray-700">{sale.buyer}</p>
                        </td>
                        <td className="py-3 px-4">
                          <p className="font-bold text-green-600">{formatPrice(sale.price)}</p>
                        </td>
                        <td className="py-3 px-4">
                          <p className="text-gray-700">{sale.date}</p>
                        </td>
                        <td className="py-3 px-4">
                          <Badge 
                            className={
                              sale.status === "completed" 
                                ? "bg-green-100 text-green-700" 
                                : "bg-yellow-100 text-yellow-700"
                            }
                          >
                            {sale.status === "completed" ? "Concluída" : "Pendente"}
                          </Badge>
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
