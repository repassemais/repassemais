"use client"

import { useState } from "react"
import { Gavel, Plus, Clock, TrendingUp, Users, Eye, MessageSquare, Filter } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import FadeIn from "@/components/animations/fade-in"
import StaggerContainer from "@/components/animations/stagger-container"
import { formatPrice } from "@/lib/utils"

const mockAuctions = [
  {
    id: "1",
    vehicle: "BMW X3 2023",
    brand: "BMW",
    model: "X3",
    year: 2023,
    image: "/placeholder.svg?height=200&width=300&text=BMW+X3",
    startPrice: 150000,
    currentBid: 180000,
    bids: 12,
    endTime: "2h 30m",
    status: "active" as const,
    seller: "Premium Motors",
    participants: 8
  },
  {
    id: "2",
    vehicle: "Audi A4 2022",
    brand: "Audi",
    model: "A4",
    year: 2022,
    image: "/placeholder.svg?height=200&width=300&text=Audi+A4",
    startPrice: 140000,
    currentBid: 165000,
    bids: 8,
    endTime: "5h 15m",
    status: "active" as const,
    seller: "Luxury Cars",
    participants: 6
  },
  {
    id: "3",
    vehicle: "Mercedes C200 2021",
    brand: "Mercedes",
    model: "C200",
    year: 2021,
    image: "/placeholder.svg?height=200&width=300&text=Mercedes+C200",
    startPrice: 130000,
    currentBid: 145000,
    bids: 15,
    endTime: "1d 2h",
    status: "active" as const,
    seller: "Elite Veículos",
    participants: 10
  }
]

const mockMyAuctions = [
  {
    id: "4",
    vehicle: "Toyota Corolla 2022",
    brand: "Toyota",
    model: "Corolla",
    year: 2022,
    image: "/placeholder.svg?height=200&width=300&text=Toyota+Corolla",
    startPrice: 80000,
    currentBid: 89000,
    bids: 6,
    endTime: "3d 5h",
    status: "active" as const,
    participants: 4
  }
]

export default function AuctionsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterBrand, setFilterBrand] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="space-y-6">
        {/* Header */}
        <FadeIn>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Gavel className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Leilões</h1>
                <p className="text-gray-600">Participe dos leilões ou crie o seu próprio</p>
              </div>
            </div>
            <Button className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700">
              <Plus className="h-4 w-4 mr-2" />
              Criar Leilão
            </Button>
          </div>
        </FadeIn>

        {/* Filters */}
        <FadeIn delay={0.2}>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    placeholder="Buscar por veículo, marca ou modelo..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="h-10"
                  />
                </div>
                <Select value={filterBrand} onValueChange={setFilterBrand}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Todas as marcas" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas as marcas</SelectItem>
                    <SelectItem value="bmw">BMW</SelectItem>
                    <SelectItem value="audi">Audi</SelectItem>
                    <SelectItem value="mercedes">Mercedes</SelectItem>
                    <SelectItem value="toyota">Toyota</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="active">Ativos</SelectItem>
                    <SelectItem value="ending">Terminando</SelectItem>
                    <SelectItem value="ended">Finalizados</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        {/* Tabs */}
        <FadeIn delay={0.4}>
          <Tabs defaultValue="all" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 lg:w-96">
              <TabsTrigger value="all">Todos os Leilões</TabsTrigger>
              <TabsTrigger value="my">Meus Leilões</TabsTrigger>
              <TabsTrigger value="participating">Participando</TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {mockAuctions.map((auction, index) => (
                  <Card key={auction.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group overflow-hidden">
                    <div className="relative">
                      <img
                        src={auction.image || "/placeholder.svg"}
                        alt={auction.vehicle}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-3 left-3">
                        <Badge className="bg-purple-500 text-white">
                          <Clock className="h-3 w-3 mr-1" />
                          {auction.endTime}
                        </Badge>
                      </div>
                      <div className="absolute top-3 right-3">
                        <Badge variant="secondary" className="bg-white/90 text-gray-900">
                          <Users className="h-3 w-3 mr-1" />
                          {auction.participants}
                        </Badge>
                      </div>
                    </div>

                    <CardContent className="p-6">
                      <div className="space-y-4">
                        <div>
                          <h3 className="font-bold text-lg text-gray-900 group-hover:text-purple-600 transition-colors">
                            {auction.vehicle}
                          </h3>
                          <p className="text-sm text-gray-600">Por: {auction.seller}</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Lance inicial:</span>
                            <span className="font-medium">{formatPrice(auction.startPrice)}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Lance atual:</span>
                            <span className="font-bold text-lg text-purple-600">{formatPrice(auction.currentBid)}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Total de lances:</span>
                            <span className="font-medium">{auction.bids}</span>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button className="flex-1 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700">
                            <TrendingUp className="h-4 w-4 mr-2" />
                            Dar Lance
                          </Button>
                          <Button variant="outline" size="icon">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="icon">
                            <MessageSquare className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </StaggerContainer>
            </TabsContent>

            <TabsContent value="my">
              <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {mockMyAuctions.map((auction, index) => (
                  <Card key={auction.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group overflow-hidden">
                    <div className="relative">
                      <img
                        src={auction.image || "/placeholder.svg"}
                        alt={auction.vehicle}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-3 left-3">
                        <Badge className="bg-green-500 text-white">
                          Meu Leilão
                        </Badge>
                      </div>
                      <div className="absolute top-3 right-3">
                        <Badge className="bg-orange-500 text-white">
                          <Clock className="h-3 w-3 mr-1" />
                          {auction.endTime}
                        </Badge>
                      </div>
                    </div>

                    <CardContent className="p-6">
                      <div className="space-y-4">
                        <div>
                          <h3 className="font-bold text-lg text-gray-900">
                            {auction.vehicle}
                          </h3>
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Lance inicial:</span>
                            <span className="font-medium">{formatPrice(auction.startPrice)}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Lance atual:</span>
                            <span className="font-bold text-lg text-green-600">{formatPrice(auction.currentBid)}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Participantes:</span>
                            <span className="font-medium">{auction.participants}</span>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">
                            <Eye className="h-4 w-4 mr-2" />
                            Gerenciar
                          </Button>
                          <Button variant="outline" size="icon">
                            <MessageSquare className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </StaggerContainer>
            </TabsContent>

            <TabsContent value="participating">
              <div className="text-center py-12">
                <Gavel className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum leilão encontrado</h3>
                <p className="text-gray-600">Você ainda não está participando de nenhum leilão</p>
              </div>
            </TabsContent>
          </Tabs>
        </FadeIn>
      </div>
    </div>
  )
}
