"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Gavel, Users, TrendingUp, Clock, MessageSquare, Eye, Settings, ArrowLeft, Phone } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import FadeIn from "@/components/animations/fade-in"
import { formatPrice } from "@/lib/utils"

interface ManageAuctionPageProps {
  params: { id: string }
}

const mockAuctionData = {
  id: "1",
  title: "Leilão Toyota Corolla XEI 2022 - Único Dono",
  vehicle: {
    brand: "Toyota",
    model: "Corolla XEI",
    year: 2022,
    plate: "ABC-1234",
    image: "/placeholder.svg?height=300&width=400&text=Toyota+Corolla"
  },
  startPrice: 50000,
  currentBid: 75000,
  reservePrice: 70000,
  buyNowPrice: 85000,
  startDate: "2024-02-15T10:00:00",
  endDate: "2024-02-22T18:00:00",
  status: "active",
  totalBids: 23,
  uniqueBidders: 8,
  views: 456,
  watchers: 34,
  bids: [
    {
      id: "1",
      bidder: "João Silva",
      amount: 75000,
      timestamp: "2024-02-20T15:30:00",
      avatar: "/placeholder.svg?height=40&width=40&text=JS"
    },
    {
      id: "2",
      bidder: "Maria Santos",
      amount: 73000,
      timestamp: "2024-02-20T14:45:00",
      avatar: "/placeholder.svg?height=40&width=40&text=MS"
    },
    {
      id: "3",
      bidder: "Pedro Lima",
      amount: 71000,
      timestamp: "2024-02-20T13:20:00",
      avatar: "/placeholder.svg?height=40&width=40&text=PL"
    }
  ],
  participants: [
    {
      id: "1",
      name: "João Silva",
      email: "joao@email.com",
      phone: "(11) 99999-9999",
      totalBids: 8,
      highestBid: 75000,
      avatar: "/placeholder.svg?height=40&width=40&text=JS"
    },
    {
      id: "2",
      name: "Maria Santos",
      email: "maria@email.com",
      phone: "(11) 88888-8888",
      totalBids: 5,
      highestBid: 73000,
      avatar: "/placeholder.svg?height=40&width=40&text=MS"
    },
    {
      id: "3",
      name: "Pedro Lima",
      email: "pedro@email.com",
      phone: "(11) 77777-7777",
      totalBids: 3,
      highestBid: 71000,
      avatar: "/placeholder.svg?height=40&width=40&text=PL"
    }
  ]
}

export default function ManageAuctionPage({ params }: ManageAuctionPageProps) {
  const router = useRouter()
  const [selectedTab, setSelectedTab] = useState("overview")

  const timeRemaining = () => {
    const end = new Date(mockAuctionData.endDate)
    const now = new Date()
    const diff = end.getTime() - now.getTime()
    
    if (diff <= 0) return "Leilão encerrado"
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    
    return `${days}d ${hours}h ${minutes}m`
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <FadeIn>
          <div className="flex items-center gap-4 mb-6">
            <Button 
              variant="ghost" 
              onClick={() => router.back()}
              className="p-2"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Gavel className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Gerenciar Leilão</h1>
                <p className="text-gray-600">{mockAuctionData.title}</p>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Lance Atual",
              value: formatPrice(mockAuctionData.currentBid),
              icon: TrendingUp,
              color: "from-green-500 to-green-600",
              bgColor: "from-green-500/10 to-green-600/10"
            },
            {
              title: "Total de Lances",
              value: mockAuctionData.totalBids,
              icon: Gavel,
              color: "from-purple-500 to-purple-600",
              bgColor: "from-purple-500/10 to-purple-600/10"
            },
            {
              title: "Participantes",
              value: mockAuctionData.uniqueBidders,
              icon: Users,
              color: "from-blue-500 to-blue-600",
              bgColor: "from-blue-500/10 to-blue-600/10"
            },
            {
              title: "Tempo Restante",
              value: timeRemaining(),
              icon: Clock,
              color: "from-orange-500 to-orange-600",
              bgColor: "from-orange-500/10 to-orange-600/10"
            }
          ].map((stat, index) => (
            <FadeIn key={stat.title} delay={index * 0.1}>
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    </div>
                    <div className={`w-12 h-12 bg-gradient-to-r ${stat.bgColor} rounded-xl flex items-center justify-center`}>
                      <stat.icon className={`w-6 h-6 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Vehicle Info */}
          <FadeIn delay={0.4}>
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Veículo em Leilão</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <img
                    src={mockAuctionData.vehicle.image || "/placeholder.svg"}
                    alt={`${mockAuctionData.vehicle.brand} ${mockAuctionData.vehicle.model}`}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div>
                    <h3 className="font-bold text-lg">
                      {mockAuctionData.vehicle.brand} {mockAuctionData.vehicle.model} {mockAuctionData.vehicle.year}
                    </h3>
                    <p className="text-gray-600">Placa: {mockAuctionData.vehicle.plate}</p>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Lance inicial:</span>
                      <span className="font-medium">{formatPrice(mockAuctionData.startPrice)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Preço de reserva:</span>
                      <span className="font-medium text-orange-600">{formatPrice(mockAuctionData.reservePrice)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Compre agora:</span>
                      <span className="font-medium text-blue-600">{formatPrice(mockAuctionData.buyNowPrice)}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      <Eye className="h-4 w-4 mr-2" />
                      Ver Anúncio
                    </Button>
                    <Button size="sm" variant="outline">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          {/* Tabs Content */}
          <div className="lg:col-span-2">
            <FadeIn delay={0.6}>
              <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="overview">Visão Geral</TabsTrigger>
                  <TabsTrigger value="bids">Lances</TabsTrigger>
                  <TabsTrigger value="participants">Participantes</TabsTrigger>
                </TabsList>

                <TabsContent value="overview">
                  <div className="space-y-6">
                    <Card className="border-0 shadow-lg">
                      <CardHeader>
                        <CardTitle>Estatísticas do Leilão</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-4 bg-blue-50 rounded-lg">
                            <p className="text-2xl font-bold text-blue-600">{mockAuctionData.views}</p>
                            <p className="text-sm text-gray-600">Visualizações</p>
                          </div>
                          <div className="text-center p-4 bg-green-50 rounded-lg">
                            <p className="text-2xl font-bold text-green-600">{mockAuctionData.watchers}</p>
                            <p className="text-sm text-gray-600">Observadores</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-0 shadow-lg">
                      <CardHeader>
                        <CardTitle>Ações Rápidas</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 gap-4">
                          <Button className="h-16 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 flex-col gap-2">
                            <MessageSquare className="h-5 w-5" />
                            Enviar Mensagem
                          </Button>
                          <Button className="h-16 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 flex-col gap-2">
                            <Settings className="h-5 w-5" />
                            Configurações
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="bids">
                  <Card className="border-0 shadow-lg">
                    <CardHeader>
                      <CardTitle>Histórico de Lances</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {mockAuctionData.bids.map((bid, index) => (
                          <div key={bid.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                                index === 0 ? 'bg-gradient-to-r from-green-500 to-green-600' : 'bg-gray-400'
                              }`}>
                                {index + 1}
                              </div>
                              <Avatar className="h-10 w-10">
                                <AvatarImage src={bid.avatar || "/placeholder.svg"} />
                                <AvatarFallback>{bid.bidder.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium text-gray-900">{bid.bidder}</p>
                                <p className="text-sm text-gray-500">
                                  {new Date(bid.timestamp).toLocaleString('pt-BR')}
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className={`font-bold text-lg ${
                                index === 0 ? 'text-green-600' : 'text-gray-700'
                              }`}>
                                {formatPrice(bid.amount)}
                              </p>
                              {index === 0 && (
                                <Badge className="bg-green-100 text-green-700">
                                  Lance Vencedor
                                </Badge>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="participants">
                  <Card className="border-0 shadow-lg">
                    <CardHeader>
                      <CardTitle>Participantes do Leilão</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {mockAuctionData.participants.map((participant) => (
                          <div key={participant.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-12 w-12">
                                <AvatarImage src={participant.avatar || "/placeholder.svg"} />
                                <AvatarFallback>{participant.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium text-gray-900">{participant.name}</p>
                                <p className="text-sm text-gray-600">{participant.email}</p>
                                <p className="text-sm text-gray-500">{participant.phone}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-green-600">{formatPrice(participant.highestBid)}</p>
                              <p className="text-sm text-gray-500">{participant.totalBids} lances</p>
                              <div className="flex gap-2 mt-2">
                                <Button size="sm" variant="outline">
                                  <Phone className="h-4 w-4" />
                                </Button>
                                <Button size="sm" variant="outline">
                                  <MessageSquare className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </FadeIn>
          </div>
        </div>
      </div>
    </div>
  )
}
