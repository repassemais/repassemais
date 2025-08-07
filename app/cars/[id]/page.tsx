"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowLeft,
  Heart,
  Share2,
  MapPin,
  Calendar,
  Fuel,
  Gauge,
  Cog,
  Palette,
  Phone,
  MessageCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { mockCars } from "@/lib/mock-data"
import { formatPrice, formatMileage } from "@/lib/utils"

interface CarDetailPageProps {
  params: { id: string }
}

export default function CarDetailPage({ params }: CarDetailPageProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const car = mockCars.find((c) => c.id === params.id)

  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Carro não encontrado</h1>
          <Link href="/">
            <Button>Voltar para a página inicial</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link href="/">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Voltar
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Images and Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <Card>
              <CardContent className="p-0">
                <div className="relative">
                  <Image
                    src={car.images[currentImageIndex] || "/placeholder.svg"}
                    alt={`${car.brand} ${car.model}`}
                    width={800}
                    height={600}
                    className="w-full h-96 object-cover rounded-t-lg"
                  />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <Button variant="secondary" size="icon">
                      <Heart className="h-4 w-4" />
                    </Button>
                    <Button variant="secondary" size="icon">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Image Thumbnails */}
                <div className="p-4">
                  <div className="flex gap-2 overflow-x-auto">
                    {car.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`flex-shrink-0 w-20 h-16 rounded-md overflow-hidden border-2 ${
                          index === currentImageIndex ? "border-blue-600" : "border-gray-200"
                        }`}
                      >
                        <Image
                          src={image || "/placeholder.svg"}
                          alt={`${car.brand} ${car.model} - ${index + 1}`}
                          width={80}
                          height={64}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Car Details */}
            <Card>
              <CardHeader>
                <CardTitle>Detalhes do Veículo</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-600">Ano</p>
                      <p className="font-semibold">{car.year}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Gauge className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-600">Quilometragem</p>
                      <p className="font-semibold">{formatMileage(car.mileage)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Fuel className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-600">Combustível</p>
                      <p className="font-semibold">{car.fuel}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Cog className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-600">Câmbio</p>
                      <p className="font-semibold">{car.transmission}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Palette className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-600">Cor</p>
                      <p className="font-semibold">{car.color}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-600">Localização</p>
                      <p className="font-semibold">
                        {car.city}, {car.state}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>Descrição</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">{car.description}</p>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Price and Contact */}
          <div className="space-y-6">
            {/* Price Card */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <h1 className="text-2xl font-bold">
                      {car.brand} {car.model}
                    </h1>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge>{car.year}</Badge>
                      <Badge variant="secondary">{car.fuel}</Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="text-3xl font-bold text-blue-600">{formatPrice(car.price)}</p>
                    {car.fipePrice && (
                      <p className="text-sm text-gray-600">Tabela FIPE: {formatPrice(car.fipePrice)}</p>
                    )}
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <Button className="w-full" size="lg">
                      <Phone className="h-4 w-4 mr-2" />
                      Ver Telefone
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent" size="lg">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Enviar Mensagem
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* FIPE Consultation */}
            <Card>
              <CardHeader>
                <CardTitle>Consulta FIPE</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">Consulte o valor deste veículo na tabela FIPE</p>
                <Link href={`/fipe?brand=${car.brand}&model=${car.model}&year=${car.year}`}>
                  <Button variant="outline" className="w-full bg-transparent">
                    Consultar FIPE
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Similar Cars */}
            <Card>
              <CardHeader>
                <CardTitle>Carros Similares</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockCars
                    .filter((c) => c.id !== car.id && c.brand === car.brand)
                    .slice(0, 3)
                    .map((similarCar) => (
                      <Link key={similarCar.id} href={`/cars/${similarCar.id}`}>
                        <div className="flex gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                          <Image
                            src={similarCar.images[0] || "/placeholder.svg"}
                            alt={`${similarCar.brand} ${similarCar.model}`}
                            width={60}
                            height={45}
                            className="w-15 h-12 object-cover rounded"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm truncate">
                              {similarCar.brand} {similarCar.model}
                            </p>
                            <p className="text-blue-600 font-semibold text-sm">{formatPrice(similarCar.price)}</p>
                          </div>
                        </div>
                      </Link>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
