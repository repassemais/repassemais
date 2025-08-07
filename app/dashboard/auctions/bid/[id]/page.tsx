"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Gavel, TrendingUp, Clock, Users, ArrowLeft, Plus, Minus, AlertTriangle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Alert, AlertDescription } from "@/components/ui/alert"
import FadeIn from "@/components/animations/fade-in"
import { formatPrice } from "@/lib/utils"

interface BidAuctionPageProps {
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
    mileage: 25000,
    fuel: "Flex",
    transmission: "Automático",
    color: "Prata",
    images: [
      "/placeholder.svg?height=400&width=600&text=Toyota+Corolla+1",
      "/placeholder.svg?height=400&width=600&text=Toyota+Corolla+2",
      "/placeholder.svg?height=400&width=600&text=Toyota+Corolla+3"
    ]
  },
  seller: "Silva Veículos",
  startPrice: 50000,
  currentBid: 75000,
  reservePrice: 70000,
  buyNowPrice: 85000,
  minIncrement: 1000,
  endDate: "2024-02-22T18:00:00",
  status: "active",
  totalBids: 23,
  uniqueBidders: 8,
  recentBids: [
    {
      id: "1",
      bidder: "João S.",
      amount: 75000,
      timestamp: "2024-02-20T15:30:00",
      isYou: false
    },
    {
      id: "2",
      bidder: "Você",
      amount: 73000,
      timestamp: "2024-02-20T14:45:00",
      isYou: true
    },
    {
      id: "3",
      bidder: "Pedro L.",
      amount: 71000,
      timestamp: "2024-02-20T13:20:00",
      isYou: false
    }
  ]
}

export default function BidAuctionPage({ params }: BidAuctionPageProps) {
  const router = useRouter()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [bidAmount, setBidAmount] = useState(mockAuctionData.currentBid + mockAuctionData.minIncrement)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState("")

  useEffect(() => {
    const timer = setInterval(() => {
      const end = new Date(mockAuctionData.endDate)
      const now = new Date()
      const diff = end.getTime() - now.getTime()
      
      if (diff <= 0) {
        setTimeRemaining("Leilão encerrado")
        return
      }
      
      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((diff % (1000 * 60)) / 1000)
      
      setTimeRemaining(`${days}d ${hours}h ${minutes}m ${seconds}s`)
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const handleBid = async () => {
    if (bidAmount <= mockAuctionData.currentBid) {
      alert("Seu lance deve ser maior que o lance atual")
      return
    }

    setIsSubmitting(true)
    
    // Simular envio do lance
    setTimeout(() => {
      alert(`Lance de ${formatPrice(bidAmount)} enviado com sucesso!`)
      setIsSubmitting(false)
      router.back()
    }, 2000)
  }

  const handleBuyNow = async () => {
    if (confirm(`Confirma a compra por ${formatPrice(mockAuctionData.buyNowPrice)}?`)) {
      setIsSubmitting(true)
      setTimeout(() => {
        alert("Compra realizada com sucesso!")
        setIsSubmitting(false)
        router.back()
      }, 2000)
    }
  }

  const quickBidAmounts = [
    mockAuctionData.currentBid + mockAuctionData.minIncrement,
    mockAuctionData.currentBid + (mockAuctionData.minIncrement * 2),
    mockAuctionData.currentBid + (mockAuctionData.minIncrement * 3),
    mockAuctionData.currentBid + (mockAuctionData.minIncrement * 5)
  ]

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
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{mockAuctionData.title}</h1>
              <p className="text-gray-600">Por: {mockAuctionData.seller}</p>
            </div>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Vehicle Images and Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <FadeIn delay={0.2}>
              <Card className="border-0 shadow-lg overflow-hidden">
                <div className="relative">
                  <img
                    src={mockAuctionData.vehicle.images[currentImageIndex] || "/placeholder.svg"}
                    alt={`${mockAuctionData.vehicle.brand} ${mockAuctionData.vehicle.model}`}
                    className="w-full h-96 object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-red-500 text-white">
                      <Clock className="h-3 w-3 mr-1" />
                      {timeRemaining}
                    </Badge>
                  </div>
                </div>
                
                <div className="p-4">
                  <div className="flex gap-2 overflow-x-auto">
                    {mockAuctionData.vehicle.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`flex-shrink-0 w-20 h-16 rounded-md overflow-hidden border-2 ${
                          index === currentImageIndex ? "border-purple-600" : "border-gray-200"
                        }`}
                      >
                        <img
                          src={image || "/placeholder.svg"}
                          alt={`${mockAuctionData.vehicle.brand} ${mockAuctionData.vehicle.model} - ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </Card>
            </FadeIn>

            {/* Vehicle Details */}
            <FadeIn delay={0.4}>
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Detalhes do Veículo</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Marca/Modelo</p>
                      <p className="font-semibold">{mockAuctionData.vehicle.brand} {mockAuctionData.vehicle.model}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Ano</p>
                      <p className="font-semibold">{mockAuctionData.vehicle.year}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Quilometragem</p>
                      <p className="font-semibold">{mockAuctionData.vehicle.mileage.toLocaleString()} km</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Combustível</p>
                      <p className="font-semibold">{mockAuctionData.vehicle.fuel}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Câmbio</p>
                      <p className="font-semibold">{mockAuctionData.vehicle.transmission}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Cor</p>
                      <p className="font-semibold">{mockAuctionData.vehicle.color}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Placa</p>
                      <p className="font-semibold">{mockAuctionData.vehicle.plate}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>

            {/* Recent Bids */}
            <FadeIn delay={0.6}>
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-500" />
                    Lances Recentes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockAuctionData.recentBids.map((bid, index) => (
                      <div key={bid.id} className={`flex items-center justify-between p-3 rounded-lg ${
                        bid.isYou ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'
                      }`}>
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                            index === 0 ? 'bg-gradient-to-r from-green-500 to-green-600' : 'bg-gray-400'
                          }`}>
                            {index + 1}
                          </div>
                          <div>
                            <p className={`font-medium ${bid.isYou ? 'text-blue-900' : 'text-gray-900'}`}>
                              {bid.bidder}
                            </p>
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
                          {bid.isYou && (
                            <Badge className="bg-blue-100 text-blue-700">
                              Seu Lance
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          </div>

          {/* Bidding Panel */}
          <div className="space-y-6">
            {/* Current Status */}
            <FadeIn delay={0.8}>
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Gavel className="h-5 w-5 text-purple-500" />
                    Status do Leilão
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-1">Lance Atual</p>
                    <p className="text-3xl font-bold text-green-600">{formatPrice(mockAuctionData.currentBid)}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <p className="font-bold text-gray-900">{mockAuctionData.totalBids}</p>
                      <p className="text-gray-600">Total de Lances</p>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <p className="font-bold text-gray-900">{mockAuctionData.uniqueBidders}</p>
                      <p className="text-gray-600">Participantes</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Lance inicial:</span>
                      <span className="font-medium">{formatPrice(mockAuctionData.startPrice)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Preço de reserva:</span>
                      <span className="font-medium text-orange-600">{formatPrice(mockAuctionData.reservePrice)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Incremento mínimo:</span>
                      <span className="font-medium">{formatPrice(mockAuctionData.minIncrement)}</span>
                    </div>
                  </div>

                  <div className="text-center p-3 bg-red-50 rounded-lg border border-red-200">
                    <p className="text-sm text-red-600 font-medium">Tempo Restante</p>
                    <p className="text-lg font-bold text-red-700">{timeRemaining}</p>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>

            {/* Bidding Form */}
            <FadeIn delay={1.0}>
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Fazer Lance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mockAuctionData.currentBid >= mockAuctionData.reservePrice && (
                    <Alert>
                      <AlertTriangle className="h-4 w-4" />
                      <AlertDescription>
                        Preço de reserva atingido! Este leilão será vendido.
                      </AlertDescription>
                    </Alert>
                  )}

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                      Seu Lance
                    </label>
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => setBidAmount(Math.max(bidAmount - mockAuctionData.minIncrement, mockAuctionData.currentBid + mockAuctionData.minIncrement))}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <Input
                        type="number"
                        value={bidAmount}
                        onChange={(e) => setBidAmount(parseInt(e.target.value) || 0)}
                        className="text-center font-bold text-lg"
                        min={mockAuctionData.currentBid + mockAuctionData.minIncrement}
                        step={mockAuctionData.minIncrement}
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => setBidAmount(bidAmount + mockAuctionData.minIncrement)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      Mínimo: {formatPrice(mockAuctionData.currentBid + mockAuctionData.minIncrement)}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {quickBidAmounts.map((amount) => (
                      <Button
                        key={amount}
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setBidAmount(amount)}
                        className="text-xs"
                      >
                        {formatPrice(amount)}
                      </Button>
                    ))}
                  </div>

                  <Button
                    onClick={handleBid}
                    disabled={isSubmitting || bidAmount <= mockAuctionData.currentBid}
                    className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700"
                  >
                    {isSubmitting ? "Enviando Lance..." : `Dar Lance - ${formatPrice(bidAmount)}`}
                  </Button>

                  <div className="border-t pt-4">
                    <Button
                      onClick={handleBuyNow}
                      disabled={isSubmitting}
                      variant="outline"
                      className="w-full border-blue-200 text-blue-600 hover:bg-blue-50"
                    >
                      Comprar Agora - {formatPrice(mockAuctionData.buyNowPrice)}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          </div>
        </div>
      </div>
    </div>
  )
}
