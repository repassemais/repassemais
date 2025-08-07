"use client"

import { useState } from "react"
import Link from "next/link"
import { Wrench, Users, Car, Calendar, Star, Phone, MessageSquare, Plus, Clock, CheckCircle, AlertCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import FadeIn from "@/components/animations/fade-in"
import StaggerContainer from "@/components/animations/stagger-container"
import { formatPrice } from "@/lib/utils"

const mockMechanicData = {
  totalPartners: 12,
  totalServices: 45,
  monthlyRevenue: 25000,
  averageRating: 4.8,
  scheduledToday: 5,
  completedThisWeek: 18,
  partneredDealers: [
    {
      id: "1",
      name: "Silva Veículos",
      contact: "João Silva",
      phone: "(11) 99999-9999",
      email: "joao@silvaveiculos.com",
      partnership: "Premium",
      servicesCount: 15,
      rating: 4.9,
      avatar: "/placeholder.svg?height=50&width=50&text=SV"
    },
    {
      id: "2",
      name: "Premium Motors",
      contact: "Carlos Santos",
      phone: "(11) 88888-8888",
      email: "carlos@premiummotors.com",
      partnership: "Standard",
      servicesCount: 8,
      rating: 4.7,
      avatar: "/placeholder.svg?height=50&width=50&text=PM"
    },
    {
      id: "3",
      name: "Elite Veículos",
      contact: "Ana Silva",
      phone: "(11) 77777-7777",
      email: "ana@eliteveiculos.com",
      partnership: "Premium",
      servicesCount: 22,
      rating: 5.0,
      avatar: "/placeholder.svg?height=50&width=50&text=EV"
    }
  ],
  todaySchedule: [
    {
      id: "1",
      time: "09:00",
      vehicle: "Toyota Corolla 2022",
      plate: "ABC-1234",
      customer: "Maria Santos",
      service: "Revisão de 30.000km",
      dealer: "Silva Veículos",
      status: "scheduled",
      duration: "2h"
    },
    {
      id: "2",
      time: "11:30",
      vehicle: "Honda Civic 2021",
      plate: "DEF-5678",
      customer: "Pedro Lima",
      service: "Troca de pastilhas de freio",
      dealer: "Premium Motors",
      status: "in_progress",
      duration: "1h30"
    },
    {
      id: "3",
      time: "14:00",
      vehicle: "VW Jetta 2020",
      plate: "GHI-9012",
      customer: "Ana Costa",
      service: "Alinhamento e balanceamento",
      dealer: "Elite Veículos",
      status: "completed",
      duration: "1h"
    }
  ],
  recentServices: [
    {
      id: "1",
      vehicle: "BMW X3 2023",
      plate: "JKL-3456",
      service: "Revisão completa",
      dealer: "Silva Veículos",
      customer: "Roberto Silva",
      date: "2024-01-15",
      value: 800,
      status: "completed",
      rating: 5
    },
    {
      id: "2",
      vehicle: "Audi A4 2022",
      plate: "MNO-7890",
      service: "Troca de óleo e filtros",
      dealer: "Premium Motors",
      customer: "Fernanda Costa",
      date: "2024-01-14",
      value: 300,
      status: "completed",
      rating: 4
    }
  ],
  vehicleHistory: [
    {
      id: "1",
      vehicle: "Toyota Corolla 2022 - ABC-1234",
      owner: "Maria Santos",
      dealer: "Silva Veículos",
      totalServices: 5,
      lastService: "2024-01-10",
      nextService: "2024-04-10",
      totalSpent: 2500,
      services: [
        { date: "2024-01-10", service: "Revisão de 30.000km", value: 600 },
        { date: "2023-12-15", service: "Troca de óleo", value: 200 },
        { date: "2023-11-20", service: "Alinhamento", value: 150 }
      ]
    }
  ]
}

export default function MechanicDashboard() {
  const [selectedTab, setSelectedTab] = useState("overview")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled": return "bg-blue-100 text-blue-700"
      case "in_progress": return "bg-yellow-100 text-yellow-700"
      case "completed": return "bg-green-100 text-green-700"
      default: return "bg-gray-100 text-gray-700"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "scheduled": return <Clock className="h-4 w-4" />
      case "in_progress": return <AlertCircle className="h-4 w-4" />
      case "completed": return <CheckCircle className="h-4 w-4" />
      default: return <Clock className="h-4 w-4" />
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "scheduled": return "Agendado"
      case "in_progress": return "Em Andamento"
      case "completed": return "Concluído"
      default: return "Desconhecido"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="space-y-6">
        {/* Header */}
        <FadeIn>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <Wrench className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Dashboard Mecânico</h1>
                <p className="text-gray-600">Auto Center Premium - Pedro Mecânico</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Link href="/dashboard/maintenance/new">
                <Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Novo Serviço
                </Button>
              </Link>
              <Link href="/dashboard/schedule">
                <Button variant="outline">
                  <Calendar className="h-4 w-4 mr-2" />
                  Agenda
                </Button>
              </Link>
            </div>
          </div>
        </FadeIn>

        {/* Stats Cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Lojistas Parceiros",
              value: mockMechanicData.totalPartners,
              icon: Users,
              color: "from-blue-500 to-blue-600",
              bgColor: "from-blue-500/10 to-blue-600/10",
              change: "+2 este mês"
            },
            {
              title: "Serviços Realizados",
              value: mockMechanicData.totalServices,
              icon: Wrench,
              color: "from-green-500 to-green-600",
              bgColor: "from-green-500/10 to-green-600/10",
              change: `${mockMechanicData.completedThisWeek} esta semana`
            },
            {
              title: "Receita Mensal",
              value: formatPrice(mockMechanicData.monthlyRevenue),
              icon: Calendar,
              color: "from-orange-500 to-orange-600",
              bgColor: "from-orange-500/10 to-orange-600/10",
              change: "+18% vs mês anterior"
            },
            {
              title: "Avaliação Média",
              value: `${mockMechanicData.averageRating}/5`,
              icon: Star,
              color: "from-yellow-500 to-yellow-600",
              bgColor: "from-yellow-500/10 to-yellow-600/10",
              change: "Baseado em 45 avaliações"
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

        {/* Today's Schedule */}
        <FadeIn delay={0.4}>
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-blue-500" />
                  Agenda de Hoje
                  <Badge className="bg-blue-100 text-blue-700 ml-2">
                    {mockMechanicData.scheduledToday} serviços
                  </Badge>
                </CardTitle>
                <Link href="/dashboard/schedule">
                  <Button variant="ghost" size="sm">
                    <Calendar className="h-4 w-4 mr-2" />
                    Ver Agenda Completa
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockMechanicData.todaySchedule.map((appointment) => (
                  <div key={appointment.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="text-center min-w-[60px]">
                      <p className="font-bold text-gray-900">{appointment.time}</p>
                      <p className="text-xs text-gray-500">{appointment.duration}</p>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium text-gray-900">{appointment.vehicle}</p>
                        <Badge className={getStatusColor(appointment.status)}>
                          {getStatusIcon(appointment.status)}
                          <span className="ml-1">{getStatusText(appointment.status)}</span>
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">{appointment.service}</p>
                      <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                        <span>Cliente: {appointment.customer}</span>
                        <span>•</span>
                        <span>Loja: {appointment.dealer}</span>
                        <span>•</span>
                        <span>Placa: {appointment.plate}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      {appointment.status === "scheduled" && (
                        <Button size="sm" className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">
                          Iniciar
                        </Button>
                      )}
                      {appointment.status === "in_progress" && (
                        <Button size="sm" className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
                          Finalizar
                        </Button>
                      )}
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Partner Dealers */}
          <FadeIn delay={0.6}>
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <Users className="h-5 w-5 text-orange-500" />
                    Lojistas Parceiros
                  </CardTitle>
                  <Link href="/dashboard/partners">
                    <Button variant="ghost" size="sm">
                      <Users className="h-4 w-4 mr-2" />
                      Ver Todos
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockMechanicData.partneredDealers.slice(0, 3).map((dealer) => (
                    <div key={dealer.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={dealer.avatar || "/placeholder.svg"} />
                        <AvatarFallback className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
                          {dealer.name.split(" ").map(n => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-gray-900">{dealer.name}</p>
                          <Badge 
                            className={
                              dealer.partnership === "Premium" 
                                ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white" 
                                : "bg-gray-100 text-gray-700"
                            }
                          >
                            {dealer.partnership}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600">{dealer.contact}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                            <span className="text-sm font-medium">{dealer.rating}</span>
                          </div>
                          <span className="text-sm text-gray-500">•</span>
                          <span className="text-sm text-gray-500">{dealer.servicesCount} serviços</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Phone className="h-4 w-4" />
                        </Button>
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

          {/* Recent Services */}
          <FadeIn delay={0.8}>
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <Wrench className="h-5 w-5 text-green-500" />
                    Serviços Recentes
                  </CardTitle>
                  <Link href="/dashboard/services">
                    <Button variant="ghost" size="sm">
                      <Wrench className="h-4 w-4 mr-2" />
                      Ver Histórico
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockMechanicData.recentServices.map((service) => (
                    <div key={service.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{service.vehicle}</p>
                        <p className="text-sm text-gray-600">{service.service}</p>
                        <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                          <span>Cliente: {service.customer}</span>
                          <span>•</span>
                          <span>{service.dealer}</span>
                          <span>•</span>
                          <span>{service.date}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-green-600">{formatPrice(service.value)}</p>
                        <div className="flex items-center gap-1 mt-1">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`h-3 w-3 ${
                                i < service.rating ? "text-yellow-500 fill-current" : "text-gray-300"
                              }`} 
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </div>

        {/* Vehicle History */}
        <FadeIn delay={1.0}>
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <Car className="h-5 w-5 text-purple-500" />
                  Histórico de Veículos
                </CardTitle>
                <Link href="/dashboard/history">
                  <Button variant="ghost" size="sm">
                    <Car className="h-4 w-4 mr-2" />
                    Ver Histórico Completo
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockMechanicData.vehicleHistory.map((vehicle) => (
                  <div key={vehicle.id} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="font-medium text-gray-900">{vehicle.vehicle}</p>
                        <p className="text-sm text-gray-600">Proprietário: {vehicle.owner} • {vehicle.dealer}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-purple-600">{formatPrice(vehicle.totalSpent)}</p>
                        <p className="text-sm text-gray-500">{vehicle.totalServices} serviços</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-3 text-sm">
                      <div>
                        <span className="text-gray-600">Último serviço:</span>
                        <p className="font-medium">{vehicle.lastService}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Próximo serviço:</span>
                        <p className="font-medium text-orange-600">{vehicle.nextService}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-medium text-gray-700">Últimos serviços:</p>
                      {vehicle.services.slice(0, 3).map((service, index) => (
                        <div key={index} className="flex justify-between items-center p-2 bg-white rounded text-sm">
                          <div>
                            <p className="font-medium">{service.service}</p>
                            <p className="text-gray-500">{service.date}</p>
                          </div>
                          <span className="font-bold text-green-600">
                            {formatPrice(service.value)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </div>
  )
}
