"use client"

import { useState } from "react"
import Link from "next/link"
import { Car, Shield, Wrench, MessageSquare, Calendar, Phone, CheckCircle, AlertCircle, Clock, Star } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import FadeIn from "@/components/animations/fade-in"
import StaggerContainer from "@/components/animations/stagger-container"
import { formatPrice } from "@/lib/utils"

const mockCustomerData = {
  totalCars: 2,
  activeWarranties: 1,
  scheduledMaintenance: 1,
  totalSpent: 15000,
  myCars: [
    {
      id: "1",
      brand: "Toyota",
      model: "Corolla XEI",
      year: 2022,
      plate: "ABC-1234",
      image: "/placeholder.svg?height=200&width=300&text=Toyota+Corolla",
      purchaseDate: "2023-06-15",
      purchasePrice: 89000,
      dealer: "Silva Veículos",
      dealerContact: "João Silva",
      dealerPhone: "(11) 99999-9999",
      dealerAvatar: "/placeholder.svg?height=40&width=40&text=JS",
      mileage: 25000,
      warranty: {
        active: true,
        endDate: "2024-06-15",
        coverage: ["Motor", "Câmbio", "Suspensão", "Freios"],
        remainingDays: 120
      },
      nextMaintenance: {
        date: "2024-02-20",
        service: "Revisão de 30.000km",
        mechanic: "Auto Center Silva",
        estimatedCost: 600
      }
    },
    {
      id: "2",
      brand: "Honda",
      model: "Civic Sport",
      year: 2020,
      plate: "DEF-5678",
      image: "/placeholder.svg?height=200&width=300&text=Honda+Civic",
      purchaseDate: "2022-03-10",
      purchasePrice: 75000,
      dealer: "Premium Motors",
      dealerContact: "Carlos Santos",
      dealerPhone: "(11) 88888-8888",
      dealerAvatar: "/placeholder.svg?height=40&width=40&text=CS",
      mileage: 45000,
      warranty: {
        active: false,
        endDate: "2023-03-10",
        coverage: [],
        remainingDays: 0
      },
      nextMaintenance: null
    }
  ],
  maintenanceHistory: [
    {
      id: "1",
      vehicleId: "1",
      date: "2024-01-10",
      service: "Revisão de 20.000km",
      mechanic: "Auto Center Silva",
      mechanicContact: "Pedro Mecânico",
      mechanicPhone: "(11) 77777-7777",
      cost: 450,
      status: "completed",
      warranty: true,
      description: "Troca de óleo, filtros e verificação geral",
      rating: 5
    },
    {
      id: "2",
      vehicleId: "1",
      date: "2024-02-15",
      service: "Alinhamento e balanceamento",
      mechanic: "Auto Center Silva",
      mechanicContact: "Pedro Mecânico",
      mechanicPhone: "(11) 77777-7777",
      cost: 180,
      status: "completed",
      warranty: false,
      description: "Alinhamento das rodas dianteiras e balanceamento",
      rating: 5
    }
  ],
  recentMessages: [
    {
      id: "1",
      sender: "João Silva",
      senderType: "dealer",
      message: "Olá Maria! Como está o Corolla? Precisa de alguma coisa?",
      time: "10:30",
      unread: true,
      avatar: "/placeholder.svg?height=40&width=40&text=JS"
    },
    {
      id: "2",
      sender: "Pedro Mecânico",
      senderType: "mechanic",
      message: "Lembrete: Revisão de 30.000km agendada para amanhã às 9h.",
      time: "09:15",
      unread: true,
      avatar: "/placeholder.svg?height=40&width=40&text=PM"
    }
  ]
}

export default function CustomerDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="space-y-6">
        {/* Header */}
        <FadeIn>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                <Car className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Meus Veículos</h1>
                <p className="text-gray-600">Maria Cliente - Acompanhe seus carros e serviços</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Link href="/dashboard/maintenance/schedule">
                <Button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">
                  <Calendar className="h-4 w-4 mr-2" />
                  Agendar Serviço
                </Button>
              </Link>
              <Link href="/dashboard/chat">
                <Button variant="outline">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Chat
                </Button>
              </Link>
            </div>
          </div>
        </FadeIn>

        {/* Stats Cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Meus Carros",
              value: mockCustomerData.totalCars,
              icon: Car,
              color: "from-blue-500 to-blue-600",
              bgColor: "from-blue-500/10 to-blue-600/10",
              change: "2 veículos ativos"
            },
            {
              title: "Garantias Ativas",
              value: mockCustomerData.activeWarranties,
              icon: Shield,
              color: "from-green-500 to-green-600",
              bgColor: "from-green-500/10 to-green-600/10",
              change: "120 dias restantes"
            },
            {
              title: "Manutenções Agendadas",
              value: mockCustomerData.scheduledMaintenance,
              icon: Calendar,
              color: "from-orange-500 to-orange-600",
              bgColor: "from-orange-500/10 to-orange-600/10",
              change: "Próxima em 5 dias"
            },
            {
              title: "Total Investido",
              value: formatPrice(mockCustomerData.totalSpent),
              icon: Wrench,
              color: "from-purple-500 to-purple-600",
              bgColor: "from-purple-500/10 to-purple-600/10",
              change: "Em manutenções"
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

        {/* My Cars */}
        <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {mockCustomerData.myCars.map((car, index) => (
            <Card key={car.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
              <div className="relative">
                <img
                  src={car.image || "/placeholder.svg"}
                  alt={`${car.brand} ${car.model}`}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-3 right-3">
                  <Badge 
                    className={
                      car.warranty.active 
                        ? "bg-green-500 text-white" 
                        : "bg-red-500 text-white"
                    }
                  >
                    {car.warranty.active ? "Garantia Ativa" : "Sem Garantia"}
                  </Badge>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-bold text-xl text-gray-900">
                      {car.brand} {car.model} {car.year}
                    </h3>
                    <p className="text-gray-600">Placa: {car.plate}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Comprado em:</span>
                      <p className="font-medium">{car.purchaseDate}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Valor pago:</span>
                      <p className="font-medium text-green-600">{formatPrice(car.purchasePrice)}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Quilometragem:</span>
                      <p className="font-medium">{car.mileage.toLocaleString()} km</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Loja:</span>
                      <p className="font-medium">{car.dealer}</p>
                    </div>
                  </div>

                  {/* Dealer Contact */}
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={car.dealerAvatar || "/placeholder.svg"} />
                        <AvatarFallback className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                          {car.dealerContact.split(" ").map(n => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="font-medium text-blue-900">{car.dealerContact}</p>
                        <p className="text-sm text-blue-700">{car.dealer}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                          <Phone className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                          <MessageSquare className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Warranty Status */}
                  {car.warranty.active ? (
                    <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-green-800">Garantia Ativa</span>
                        <span className="text-sm text-green-600">{car.warranty.remainingDays} dias restantes</span>
                      </div>
                      <Progress 
                        value={(car.warranty.remainingDays / 365) * 100} 
                        className="h-2 mb-2"
                      />
                      <div className="flex flex-wrap gap-1">
                        {car.warranty.coverage.map((item, index) => (
                          <Badge key={index} variant="secondary" className="bg-green-100 text-green-700 text-xs">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="p-3 bg-red-50 rounded-lg border border-red-200 text-center">
                      <AlertCircle className="h-8 w-8 text-red-400 mx-auto mb-2" />
                      <p className="text-sm font-medium text-red-800">Garantia Expirada</p>
                      <p className="text-xs text-red-600">Expirou em {car.warranty.endDate}</p>
                    </div>
                  )}

                  {/* Next Maintenance */}
                  {car.nextMaintenance && (
                    <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="h-4 w-4 text-orange-600" />
                        <span className="text-sm font-medium text-orange-800">Próxima Manutenção</span>
                      </div>
                      <p className="text-sm text-orange-700">{car.nextMaintenance.service}</p>
                      <div className="flex justify-between items-center mt-2 text-xs text-orange-600">
                        <span>{car.nextMaintenance.date} • {car.nextMaintenance.mechanic}</span>
                        <span className="font-medium">{formatPrice(car.nextMaintenance.estimatedCost)}</span>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
                      <Shield className="h-4 w-4 mr-2" />
                      Ver Garantia
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      <Wrench className="h-4 w-4 mr-2" />
                      Histórico
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </StaggerContainer>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Messages */}
          <FadeIn delay={0.6}>
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-green-500" />
                    Mensagens Recentes
                    {mockCustomerData.recentMessages.filter(m => m.unread).length > 0 && (
                      <Badge className="bg-red-500 text-white ml-2">
                        {mockCustomerData.recentMessages.filter(m => m.unread).length}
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
                  {mockCustomerData.recentMessages.map((message) => (
                    <div key={message.id} className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                      message.unread ? "bg-blue-50 border border-blue-200" : "bg-gray-50 hover:bg-gray-100"
                    }`}>
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={message.avatar || "/placeholder.svg"} />
                        <AvatarFallback className={`text-white ${
                          message.senderType === "dealer" 
                            ? "bg-gradient-to-r from-blue-500 to-blue-600" 
                            : "bg-gradient-to-r from-green-500 to-green-600"
                        }`}>
                          {message.sender.split(" ").map(n => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <p className={`font-medium ${message.unread ? "text-blue-900" : "text-gray-900"}`}>
                              {message.sender}
                            </p>
                            <Badge 
                              variant="secondary" 
                              className={`text-xs ${
                                message.senderType === "dealer" 
                                  ? "bg-blue-100 text-blue-700" 
                                  : "bg-green-100 text-green-700"
                              }`}
                            >
                              {message.senderType === "dealer" ? "Lojista" : "Mecânico"}
                            </Badge>
                          </div>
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

          {/* Maintenance History */}
          <FadeIn delay={0.8}>
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <Wrench className="h-5 w-5 text-purple-500" />
                    Histórico de Manutenções
                  </CardTitle>
                  <Link href="/dashboard/maintenance">
                    <Button variant="ghost" size="sm">
                      <Wrench className="h-4 w-4 mr-2" />
                      Ver Histórico
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockCustomerData.maintenanceHistory.map((maintenance) => (
                    <div key={maintenance.id} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium text-gray-900">{maintenance.service}</p>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`h-3 w-3 ${
                                i < maintenance.rating ? "text-yellow-500 fill-current" : "text-gray-300"
                              }`} 
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{maintenance.description}</p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center gap-4">
                          <span>{maintenance.date}</span>
                          <span>•</span>
                          <span>{maintenance.mechanic}</span>
                          {maintenance.warranty && (
                            <>
                              <span>•</span>
                              <Badge variant="secondary" className="bg-green-100 text-green-700">
                                Garantia
                              </Badge>
                            </>
                          )}
                        </div>
                        <span className="font-bold text-green-600">{formatPrice(maintenance.cost)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </div>

        {/* Quick Actions */}
        <FadeIn delay={1.0}>
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Ações Rápidas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Link href="/dashboard/maintenance/schedule">
                  <Button className="h-20 w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 flex-col gap-2">
                    <Calendar className="h-6 w-6" />
                    Agendar Serviço
                  </Button>
                </Link>
                <Link href="/dashboard/warranties">
                  <Button className="h-20 w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 flex-col gap-2">
                    <Shield className="h-6 w-6" />
                    Minhas Garantias
                  </Button>
                </Link>
                <Link href="/dashboard/chat">
                  <Button className="h-20 w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 flex-col gap-2 relative">
                    <MessageSquare className="h-6 w-6" />
                    Chat
                    {mockCustomerData.recentMessages.filter(m => m.unread).length > 0 && (
                      <Badge className="absolute -top-2 -right-2 bg-red-500 text-white">
                        {mockCustomerData.recentMessages.filter(m => m.unread).length}
                      </Badge>
                    )}
                  </Button>
                </Link>
                <Link href="/dashboard/maintenance">
                  <Button className="h-20 w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 flex-col gap-2">
                    <Wrench className="h-6 w-6" />
                    Histórico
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
