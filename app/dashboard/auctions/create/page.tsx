"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Gavel, Car, Calendar, DollarSign, Clock, ArrowLeft } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import FadeIn from "@/components/animations/fade-in"
import { formatPrice } from "@/lib/utils"

const mockVehicles = [
  {
    id: "1",
    name: "Toyota Corolla XEI 2022",
    plate: "ABC-1234",
    price: 89000,
    image: "/placeholder.svg?height=100&width=150&text=Toyota+Corolla"
  },
  {
    id: "2",
    name: "Honda Civic Sport 2021",
    plate: "DEF-5678",
    price: 95000,
    image: "/placeholder.svg?height=100&width=150&text=Honda+Civic"
  },
  {
    id: "3",
    name: "VW Jetta Comfortline 2020",
    plate: "GHI-9012",
    price: 78000,
    image: "/placeholder.svg?height=100&width=150&text=VW+Jetta"
  }
]

export default function CreateAuctionPage() {
  const router = useRouter()
  const [selectedVehicle, setSelectedVehicle] = useState("")
  const [auctionData, setAuctionData] = useState({
    title: "",
    description: "",
    startPrice: "",
    reservePrice: "",
    startDate: "",
    endDate: "",
    duration: "7", // dias
    autoExtend: true,
    buyNowPrice: "",
    enableBuyNow: false
  })

  const selectedVehicleData = mockVehicles.find(v => v.id === selectedVehicle)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aqui você salvaria o leilão
    console.log("Criando leilão:", { vehicleId: selectedVehicle, ...auctionData })
    router.push("/dashboard/auctions")
  }

  const calculateEndDate = (startDate: string, duration: string) => {
    if (!startDate || !duration) return ""
    const start = new Date(startDate)
    const end = new Date(start.getTime() + parseInt(duration) * 24 * 60 * 60 * 1000)
    return end.toISOString().split('T')[0]
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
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
                <h1 className="text-3xl font-bold text-gray-900">Criar Novo Leilão</h1>
                <p className="text-gray-600">Configure seu leilão e atraia mais compradores</p>
              </div>
            </div>
          </div>
        </FadeIn>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Seleção de Veículo */}
          <FadeIn delay={0.2}>
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Car className="h-5 w-5 text-blue-500" />
                  Selecionar Veículo
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="vehicle">Veículo para Leilão</Label>
                  <Select value={selectedVehicle} onValueChange={setSelectedVehicle}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione um veículo do seu estoque" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockVehicles.map((vehicle) => (
                        <SelectItem key={vehicle.id} value={vehicle.id}>
                          {vehicle.name} - {vehicle.plate}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {selectedVehicleData && (
                  <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <img
                      src={selectedVehicleData.image || "/placeholder.svg"}
                      alt={selectedVehicleData.name}
                      className="w-20 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{selectedVehicleData.name}</p>
                      <p className="text-sm text-gray-600">Placa: {selectedVehicleData.plate}</p>
                      <p className="text-sm text-blue-600 font-semibold">
                        Preço atual: {formatPrice(selectedVehicleData.price)}
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </FadeIn>

          {/* Informações do Leilão */}
          <FadeIn delay={0.4}>
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gavel className="h-5 w-5 text-purple-500" />
                  Informações do Leilão
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="title">Título do Leilão</Label>
                  <Input
                    id="title"
                    placeholder="Ex: Leilão Toyota Corolla XEI 2022 - Único Dono"
                    value={auctionData.title}
                    onChange={(e) => setAuctionData({...auctionData, title: e.target.value})}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="description">Descrição</Label>
                  <Textarea
                    id="description"
                    placeholder="Descreva o veículo, condições especiais, histórico, etc..."
                    value={auctionData.description}
                    onChange={(e) => setAuctionData({...auctionData, description: e.target.value})}
                    rows={4}
                  />
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          {/* Configurações de Preço */}
          <FadeIn delay={0.6}>
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-green-500" />
                  Configurações de Preço
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="startPrice">Lance Inicial</Label>
                    <Input
                      id="startPrice"
                      type="number"
                      placeholder="50000"
                      value={auctionData.startPrice}
                      onChange={(e) => setAuctionData({...auctionData, startPrice: e.target.value})}
                      required
                    />
                    <p className="text-sm text-gray-500 mt-1">Valor mínimo para o primeiro lance</p>
                  </div>

                  <div>
                    <Label htmlFor="reservePrice">Preço de Reserva (Opcional)</Label>
                    <Input
                      id="reservePrice"
                      type="number"
                      placeholder="70000"
                      value={auctionData.reservePrice}
                      onChange={(e) => setAuctionData({...auctionData, reservePrice: e.target.value})}
                    />
                    <p className="text-sm text-gray-500 mt-1">Valor mínimo para venda</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="enableBuyNow"
                    checked={auctionData.enableBuyNow}
                    onCheckedChange={(checked) => setAuctionData({...auctionData, enableBuyNow: checked as boolean})}
                  />
                  <Label htmlFor="enableBuyNow">Habilitar "Compre Agora"</Label>
                </div>

                {auctionData.enableBuyNow && (
                  <div>
                    <Label htmlFor="buyNowPrice">Preço "Compre Agora"</Label>
                    <Input
                      id="buyNowPrice"
                      type="number"
                      placeholder="85000"
                      value={auctionData.buyNowPrice}
                      onChange={(e) => setAuctionData({...auctionData, buyNowPrice: e.target.value})}
                    />
                    <p className="text-sm text-gray-500 mt-1">Preço para compra imediata</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </FadeIn>

          {/* Configurações de Tempo */}
          <FadeIn delay={0.8}>
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-orange-500" />
                  Configurações de Tempo
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="startDate">Data de Início</Label>
                    <Input
                      id="startDate"
                      type="datetime-local"
                      value={auctionData.startDate}
                      onChange={(e) => setAuctionData({...auctionData, startDate: e.target.value})}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="duration">Duração (dias)</Label>
                    <Select 
                      value={auctionData.duration} 
                      onValueChange={(value) => {
                        setAuctionData({
                          ...auctionData, 
                          duration: value,
                          endDate: calculateEndDate(auctionData.startDate, value)
                        })
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 dia</SelectItem>
                        <SelectItem value="3">3 dias</SelectItem>
                        <SelectItem value="5">5 dias</SelectItem>
                        <SelectItem value="7">7 dias</SelectItem>
                        <SelectItem value="10">10 dias</SelectItem>
                        <SelectItem value="14">14 dias</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="endDate">Data de Término</Label>
                    <Input
                      id="endDate"
                      type="datetime-local"
                      value={auctionData.endDate || calculateEndDate(auctionData.startDate, auctionData.duration)}
                      onChange={(e) => setAuctionData({...auctionData, endDate: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="autoExtend"
                    checked={auctionData.autoExtend}
                    onCheckedChange={(checked) => setAuctionData({...auctionData, autoExtend: checked as boolean})}
                  />
                  <Label htmlFor="autoExtend">Extensão automática (adiciona 5 min se houver lance nos últimos 5 min)</Label>
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          {/* Resumo e Ações */}
          <FadeIn delay={1.0}>
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Resumo do Leilão</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Veículo:</span>
                    <span className="font-medium">{selectedVehicleData?.name || "Nenhum selecionado"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Lance inicial:</span>
                    <span className="font-medium text-green-600">
                      {auctionData.startPrice ? formatPrice(parseInt(auctionData.startPrice)) : "R$ 0"}
                    </span>
                  </div>
                  {auctionData.reservePrice && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Preço de reserva:</span>
                      <span className="font-medium text-orange-600">
                        {formatPrice(parseInt(auctionData.reservePrice))}
                      </span>
                    </div>
                  )}
                  {auctionData.enableBuyNow && auctionData.buyNowPrice && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Compre agora:</span>
                      <span className="font-medium text-blue-600">
                        {formatPrice(parseInt(auctionData.buyNowPrice))}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-600">Duração:</span>
                    <span className="font-medium">{auctionData.duration} dias</span>
                  </div>
                </div>

                <div className="flex gap-4 mt-6">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => router.back()}
                    className="flex-1"
                  >
                    Cancelar
                  </Button>
                  <Button 
                    type="submit" 
                    className="flex-1 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700"
                    disabled={!selectedVehicle || !auctionData.title || !auctionData.startPrice}
                  >
                    Criar Leilão
                  </Button>
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </form>
      </div>
    </div>
  )
}
