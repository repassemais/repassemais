"use client"

import { useState } from "react"
import { Wrench, Plus, Star, Phone, MessageSquare, MapPin, Search, Filter } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import FadeIn from "@/components/animations/fade-in"
import StaggerContainer from "@/components/animations/stagger-container"

const mockMechanics = [
  {
    id: "1",
    name: "Auto Center Silva",
    owner: "Carlos Silva",
    phone: "(11) 99999-9999",
    email: "carlos@autocentrosilva.com",
    address: "Rua das Flores, 123 - São Paulo, SP",
    specialties: ["Revisão", "Motor", "Freios", "Suspensão"],
    rating: 4.8,
    totalReviews: 156,
    partnership: "Premium",
    servicesCompleted: 45,
    averagePrice: 350,
    responseTime: "2h",
    avatar: "/placeholder.svg?height=60&width=60&text=AS",
    isPartner: true,
    joinDate: "2023-01-15"
  },
  {
    id: "2",
    name: "Oficina Premium",
    owner: "Ana Santos",
    phone: "(11) 88888-8888",
    email: "ana@oficinapremium.com",
    address: "Av. Paulista, 456 - São Paulo, SP",
    specialties: ["Elétrica", "Ar Condicionado", "Injeção"],
    rating: 4.9,
    totalReviews: 203,
    partnership: "Standard",
    servicesCompleted: 32,
    averagePrice: 280,
    responseTime: "1h",
    avatar: "/placeholder.svg?height=60&width=60&text=OP",
    isPartner: true,
    joinDate: "2023-03-20"
  },
  {
    id: "3",
    name: "Mecânica do João",
    owner: "João Oliveira",
    phone: "(11) 77777-7777",
    email: "joao@mecanicadojoao.com",
    address: "Rua da Consolação, 789 - São Paulo, SP",
    specialties: ["Câmbio", "Embreagem", "Direção"],
    rating: 4.6,
    totalReviews: 89,
    partnership: null,
    servicesCompleted: 0,
    averagePrice: 320,
    responseTime: "4h",
    avatar: "/placeholder.svg?height=60&width=60&text=MJ",
    isPartner: false,
    joinDate: null
  }
]

export default function MechanicsPage() {
  const [selectedTab, setSelectedTab] = useState("partners")
  const [searchTerm, setSearchTerm] = useState("")
  const [specialtyFilter, setSpecialtyFilter] = useState("all")

  const filteredMechanics = mockMechanics.filter(mechanic => {
    const matchesSearch = mechanic.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mechanic.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mechanic.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesSpecialty = specialtyFilter === "all" || 
                            mechanic.specialties.some(s => s.toLowerCase().includes(specialtyFilter.toLowerCase()))
    
    const matchesTab = selectedTab === "all" || 
                      (selectedTab === "partners" && mechanic.isPartner) ||
                      (selectedTab === "available" && !mechanic.isPartner)
    
    return matchesSearch && matchesSpecialty && matchesTab
  })

  const allSpecialties = Array.from(new Set(mockMechanics.flatMap(m => m.specialties)))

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
                <h1 className="text-3xl font-bold text-gray-900">Mecânicos</h1>
                <p className="text-gray-600">Gerencie suas parcerias e encontre novos mecânicos</p>
              </div>
            </div>
            <Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Convidar Mecânico
            </Button>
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
                    placeholder="Buscar por nome, proprietário ou especialidade..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Select value={specialtyFilter} onValueChange={setSpecialtyFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Especialidade" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas</SelectItem>
                    {allSpecialties.map((specialty) => (
                      <SelectItem key={specialty} value={specialty.toLowerCase()}>
                        {specialty}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        {/* Tabs */}
        <FadeIn delay={0.4}>
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 lg:w-96">
              <TabsTrigger value="partners">Parceiros</TabsTrigger>
              <TabsTrigger value="available">Disponíveis</TabsTrigger>
              <TabsTrigger value="all">Todos</TabsTrigger>
            </TabsList>

            <TabsContent value={selectedTab}>
              <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredMechanics.map((mechanic, index) => (
                  <Card key={mechanic.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        {/* Header */}
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-12 w-12">
                              <AvatarImage src={mechanic.avatar || "/placeholder.svg"} />
                              <AvatarFallback className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                                {mechanic.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h3 className="font-bold text-lg text-gray-900">{mechanic.name}</h3>
                              <p className="text-sm text-gray-600">{mechanic.owner}</p>
                            </div>
                          </div>
                          {mechanic.partnership && (
                            <Badge 
                              className={
                                mechanic.partnership === "Premium" 
                                  ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white" 
                                  : "bg-gray-100 text-gray-700"
                              }
                            >
                              {mechanic.partnership}
                            </Badge>
                          )}
                        </div>

                        {/* Rating */}
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                            <span className="font-medium">{mechanic.rating}</span>
                          </div>
                          <span className="text-sm text-gray-500">({mechanic.totalReviews} avaliações)</span>
                        </div>

                        {/* Location */}
                        <div className="flex items-start gap-2">
                          <MapPin className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                          <p className="text-sm text-gray-600">{mechanic.address}</p>
                        </div>

                        {/* Specialties */}
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-2">Especialidades:</p>
                          <div className="flex flex-wrap gap-1">
                            {mechanic.specialties.map((specialty) => (
                              <Badge key={specialty} variant="secondary" className="text-xs">
                                {specialty}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Stats */}
                        {mechanic.isPartner && (
                          <div className="grid grid-cols-3 gap-2 text-center text-sm">
                            <div className="p-2 bg-gray-50 rounded">
                              <p className="font-bold text-gray-900">{mechanic.servicesCompleted}</p>
                              <p className="text-gray-600 text-xs">Serviços</p>
                            </div>
                            <div className="p-2 bg-gray-50 rounded">
                              <p className="font-bold text-gray-900">R$ {mechanic.averagePrice}</p>
                              <p className="text-gray-600 text-xs">Preço Médio</p>
                            </div>
                            <div className="p-2 bg-gray-50 rounded">
                              <p className="font-bold text-gray-900">{mechanic.responseTime}</p>
                              <p className="text-gray-600 text-xs">Resposta</p>
                            </div>
                          </div>
                        )}

                        {/* Actions */}
                        <div className="flex gap-2">
                          {mechanic.isPartner ? (
                            <>
                              <Button size="sm" className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
                                <Phone className="h-4 w-4 mr-2" />
                                Ligar
                              </Button>
                              <Button size="sm" variant="outline" className="flex-1">
                                <MessageSquare className="h-4 w-4 mr-2" />
                                Chat
                              </Button>
                            </>
                          ) : (
                            <>
                              <Button size="sm" variant="outline" className="flex-1">
                                <Phone className="h-4 w-4 mr-2" />
                                Contato
                              </Button>
                              <Button size="sm" className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">
                                <Plus className="h-4 w-4 mr-2" />
                                Convidar
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </StaggerContainer>

              {filteredMechanics.length === 0 && (
                <div className="text-center py-16">
                  <Wrench className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum mecânico encontrado</h3>
                  <p className="text-gray-600 mb-4">Tente ajustar os filtros ou convide novos mecânicos</p>
                  <Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
                    <Plus className="h-4 w-4 mr-2" />
                    Convidar Mecânico
                  </Button>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </FadeIn>
      </div>
    </div>
  )
}
