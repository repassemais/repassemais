"use client"

import { useState } from "react"
import Link from "next/link"
import { Car, Plus, Eye, Edit, Trash2, Search, Filter, Grid, List } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import FadeIn from "@/components/animations/fade-in"
import StaggerContainer from "@/components/animations/stagger-container"
import { formatPrice, formatMileage } from "@/lib/utils"

const mockVehicles = [
  {
    id: "1",
    brand: "Toyota",
    model: "Corolla XEI",
    year: 2022,
    plate: "ABC-1234",
    fuel: "Flex",
    transmission: "Automático",
    mileage: 25000,
    color: "Prata",
    price: 89000,
    status: "available",
    images: ["/placeholder.svg?height=200&width=300&text=Toyota+Corolla"],
    description: "Corolla XEI 2.0 Flex Automático, único dono, revisões em dia.",
    createdAt: "2024-01-15",
    views: 245,
    favorites: 12
  },
  {
    id: "2",
    brand: "Honda",
    model: "Civic Sport",
    year: 2021,
    plate: "DEF-5678",
    fuel: "Flex",
    transmission: "Manual",
    mileage: 32000,
    color: "Preto",
    price: 95000,
    status: "sold",
    images: ["/placeholder.svg?height=200&width=300&text=Honda+Civic"],
    description: "Honda Civic Sport 2.0 Flex Manual, carro impecável.",
    createdAt: "2024-01-10",
    views: 189,
    favorites: 8,
    soldDate: "2024-01-20",
    soldPrice: 93000
  },
  {
    id: "3",
    brand: "Volkswagen",
    model: "Jetta Comfortline",
    year: 2020,
    plate: "GHI-9012",
    fuel: "Flex",
    transmission: "Automático",
    mileage: 45000,
    color: "Branco",
    price: 78000,
    status: "auction",
    images: ["/placeholder.svg?height=200&width=300&text=VW+Jetta"],
    description: "Jetta Comfortline TSI Automático, interior em couro.",
    createdAt: "2024-01-08",
    views: 156,
    favorites: 15,
    auctionEndDate: "2024-02-25",
    currentBid: 82000
  }
]

export default function VehiclesPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredVehicles = mockVehicles.filter(vehicle => {
    const matchesSearch = vehicle.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vehicle.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vehicle.plate.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === "all" || vehicle.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available": return "bg-green-100 text-green-700"
      case "sold": return "bg-blue-100 text-blue-700"
      case "auction": return "bg-purple-100 text-purple-700"
      case "reserved": return "bg-yellow-100 text-yellow-700"
      default: return "bg-gray-100 text-gray-700"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "available": return "Disponível"
      case "sold": return "Vendido"
      case "auction": return "Em Leilão"
      case "reserved": return "Reservado"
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
                <Car className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Meus Veículos</h1>
                <p className="text-gray-600">Gerencie seu estoque de veículos</p>
              </div>
            </div>
            <Link href="/dashboard/vehicles/new">
              <Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Cadastrar Veículo
              </Button>
            </Link>
          </div>
        </FadeIn>

        {/* Filters */}
        <FadeIn delay={0.2}>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4 items-center">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <Input
                    placeholder="Buscar por marca, modelo ou placa..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="available">Disponível</SelectItem>
                    <SelectItem value="sold">Vendido</SelectItem>
                    <SelectItem value="auction">Em Leilão</SelectItem>
                    <SelectItem value="reserved">Reservado</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex border rounded-lg">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className="rounded-r-none"
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className="rounded-l-none"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        {/* Results Header */}
        <FadeIn delay={0.4}>
          <div className="flex justify-between items-center">
            <p className="text-gray-600">
              {filteredVehicles.length} veículo{filteredVehicles.length !== 1 ? 's' : ''} encontrado{filteredVehicles.length !== 1 ? 's' : ''}
            </p>
          </div>
        </FadeIn>

        {/* Vehicles Grid/List */}
        <StaggerContainer className={`grid gap-6 ${
          viewMode === "grid" 
            ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" 
            : "grid-cols-1"
        }`}>
          {filteredVehicles.map((vehicle, index) => (
            <Card key={vehicle.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group overflow-hidden">
              {viewMode === "grid" ? (
                <>
                  <div className="relative">
                    <img
                      src={vehicle.images[0] || "/placeholder.svg"}
                      alt={`${vehicle.brand} ${vehicle.model}`}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge className={getStatusColor(vehicle.status)}>
                        {getStatusText(vehicle.status)}
                      </Badge>
                    </div>
                    <div className="absolute top-3 right-3 flex gap-2">
                      <Badge variant="secondary" className="bg-white/90 text-gray-900">
                        <Eye className="h-3 w-3 mr-1" />
                        {vehicle.views}
                      </Badge>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-bold text-lg text-gray-900">
                          {vehicle.brand} {vehicle.model} {vehicle.year}
                        </h3>
                        <p className="text-gray-600">Placa: {vehicle.plate}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                        <span>{formatMileage(vehicle.mileage)}</span>
                        <span>{vehicle.fuel}</span>
                        <span>{vehicle.transmission}</span>
                        <span>{vehicle.color}</span>
                      </div>

                      <div className="flex justify-between items-center">
                        <p className="text-2xl font-bold text-green-600">
                          {vehicle.status === "sold" && vehicle.soldPrice 
                            ? formatPrice(vehicle.soldPrice)
                            : vehicle.status === "auction" && vehicle.currentBid
                            ? formatPrice(vehicle.currentBid)
                            : formatPrice(vehicle.price)
                          }
                        </p>
                        {vehicle.status === "sold" && (
                          <Badge className="bg-blue-100 text-blue-700">
                            Vendido por {formatPrice(vehicle.soldPrice!)}
                          </Badge>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          <Eye className="h-4 w-4 mr-2" />
                          Ver
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          <Edit className="h-4 w-4 mr-2" />
                          Editar
                        </Button>
                        <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </>
              ) : (
                <div className="flex">
                  <div className="w-64 h-48 flex-shrink-0">
                    <img
                      src={vehicle.images[0] || "/placeholder.svg"}
                      alt={`${vehicle.brand} ${vehicle.model}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="flex-1 p-6">
                    <div className="flex justify-between h-full">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-3">
                          <h3 className="font-bold text-xl text-gray-900">
                            {vehicle.brand} {vehicle.model} {vehicle.year}
                          </h3>
                          <Badge className={getStatusColor(vehicle.status)}>
                            {getStatusText(vehicle.status)}
                          </Badge>
                        </div>
                        
                        <p className="text-gray-600">Placa: {vehicle.plate}</p>
                        
                        <div className="grid grid-cols-4 gap-4 text-sm text-gray-600">
                          <span>{formatMileage(vehicle.mileage)}</span>
                          <span>{vehicle.fuel}</span>
                          <span>{vehicle.transmission}</span>
                          <span>{vehicle.color}</span>
                        </div>

                        <p className="text-gray-600 text-sm line-clamp-2">{vehicle.description}</p>

                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span>Criado em: {vehicle.createdAt}</span>
                          <span>{vehicle.views} visualizações</span>
                          <span>{vehicle.favorites} favoritos</span>
                        </div>
                      </div>

                      <div className="flex flex-col justify-between items-end ml-6">
                        <p className="text-2xl font-bold text-green-600">
                          {vehicle.status === "sold" && vehicle.soldPrice 
                            ? formatPrice(vehicle.soldPrice)
                            : vehicle.status === "auction" && vehicle.currentBid
                            ? formatPrice(vehicle.currentBid)
                            : formatPrice(vehicle.price)
                          }
                        </p>

                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </div>
              )}
            </Card>
          ))}
        </StaggerContainer>

        {filteredVehicles.length === 0 && (
          <div className="text-center py-16">
            <Car className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum veículo encontrado</h3>
            <p className="text-gray-600 mb-4">Tente ajustar os filtros ou cadastre um novo veículo</p>
            <Link href="/dashboard/vehicles/new">
              <Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Cadastrar Primeiro Veículo
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
