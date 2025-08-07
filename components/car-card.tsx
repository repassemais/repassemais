"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Heart, MapPin, Fuel, Calendar, Gauge, Phone, MessageCircle, Eye } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Car } from "@/lib/types"
import { formatPrice, formatMileage } from "@/lib/utils"
import { cn } from "@/lib/utils"

interface CarCardProps {
  car: Car
  viewMode?: "grid" | "list"
}

export default function CarCard({ car, viewMode = "grid" }: CarCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isFavorited, setIsFavorited] = useState(false)

  if (viewMode === "list") {
    return (
      <Card 
        className="overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 group border-0 shadow-lg"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex">
          <div className="relative w-80 h-48 flex-shrink-0 overflow-hidden">
            <Link href={`/cars/${car.id}`}>
              <Image
                src={car.images[0] || "/placeholder.svg"}
                alt={`${car.brand} ${car.model}`}
                fill
                className={cn(
                  "object-cover transition-all duration-700",
                  isHovered ? "scale-110" : "scale-100"
                )}
              />
            </Link>
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <Button 
              variant="ghost" 
              size="icon" 
              className={cn(
                "absolute top-3 right-3 bg-white/90 backdrop-blur-sm hover:bg-white transition-all duration-300",
                isFavorited ? "text-red-500" : "text-gray-600 hover:text-red-500"
              )}
              onClick={() => setIsFavorited(!isFavorited)}
            >
              <Heart className={cn("h-4 w-4 transition-all duration-300", isFavorited && "fill-current")} />
            </Button>

            <div className="absolute bottom-3 left-3 flex gap-2">
              <Badge className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0 shadow-lg">
                {car.year}
              </Badge>
              <Badge className="bg-white/90 text-gray-900 border-0 shadow-lg backdrop-blur-sm">
                <Eye className="h-3 w-3 mr-1" />
                1.2k
              </Badge>
            </div>
          </div>

          <CardContent className="flex-1 p-6">
            <div className="flex justify-between h-full">
              <div className="flex-1">
                <div className="mb-4">
                  <Link href={`/cars/${car.id}`}>
                    <h3 className="font-bold text-xl hover:text-orange-500 transition-colors duration-300 mb-2 group-hover:text-orange-500">
                      {car.brand} {car.model}
                    </h3>
                  </Link>
                  <p className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                    {formatPrice(car.price)}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-orange-500" />
                    {car.year}
                  </div>
                  <div className="flex items-center gap-2">
                    <Gauge className="h-4 w-4 text-orange-500" />
                    {formatMileage(car.mileage)}
                  </div>
                  <div className="flex items-center gap-2">
                    <Fuel className="h-4 w-4 text-orange-500" />
                    {car.fuel}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-orange-500" />
                    {car.city}, {car.state}
                  </div>
                </div>

                <div className="flex gap-2 mb-4">
                  <Badge variant="secondary" className="bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors">
                    {car.transmission}
                  </Badge>
                  <Badge variant="secondary" className="bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors">
                    {car.color}
                  </Badge>
                </div>

                <p className="text-gray-600 text-sm line-clamp-2">{car.description}</p>
              </div>

              <div className="flex flex-col gap-3 ml-6">
                <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 gap-2 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <Phone className="h-4 w-4" />
                  Ver Telefone
                </Button>
                <Button variant="outline" className="gap-2 border-orange-200 text-orange-600 hover:bg-orange-50 transition-all duration-300 hover:scale-105">
                  <MessageCircle className="h-4 w-4" />
                  Mensagem
                </Button>
                <Link href={`/cars/${car.id}`}>
                  <Button variant="outline" className="w-full border-gray-200 hover:bg-gray-50 transition-all duration-300 hover:scale-105">
                    Ver Detalhes
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </div>
      </Card>
    )
  }

  return (
    <Card 
      className="overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group border-0 shadow-lg bg-white"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden">
        <Link href={`/cars/${car.id}`}>
          <Image
            src={car.images[0] || "/placeholder.svg"}
            alt={`${car.brand} ${car.model}`}
            width={400}
            height={300}
            className={cn(
              "w-full h-48 object-cover transition-all duration-700",
              isHovered ? "scale-110" : "scale-100"
            )}
          />
        </Link>
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <Button 
          variant="ghost" 
          size="icon" 
          className={cn(
            "absolute top-3 right-3 bg-white/90 backdrop-blur-sm hover:bg-white transition-all duration-300 hover:scale-110",
            isFavorited ? "text-red-500" : "text-gray-600 hover:text-red-500"
          )}
          onClick={() => setIsFavorited(!isFavorited)}
        >
          <Heart className={cn("h-4 w-4 transition-all duration-300", isFavorited && "fill-current")} />
        </Button>

        <div className="absolute bottom-3 left-3 flex gap-2">
          <Badge className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0 shadow-lg">
            {car.year}
          </Badge>
          <Badge className="bg-white/90 text-gray-900 border-0 shadow-lg backdrop-blur-sm">
            <Eye className="h-3 w-3 mr-1" />
            1.2k
          </Badge>
        </div>
      </div>

      <CardContent className="p-6">
        <div className="space-y-4">
          <div>
            <Link href={`/cars/${car.id}`}>
              <h3 className="font-bold text-lg hover:text-orange-500 transition-colors duration-300 group-hover:text-orange-500">
                {car.brand} {car.model}
              </h3>
            </Link>
            <p className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent mt-1">
              {formatPrice(car.price)}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4 text-orange-500" />
              {car.year}
            </div>
            <div className="flex items-center gap-1">
              <Gauge className="h-4 w-4 text-orange-500" />
              {formatMileage(car.mileage)}
            </div>
            <div className="flex items-center gap-1">
              <Fuel className="h-4 w-4 text-orange-500" />
              {car.fuel}
            </div>
          </div>

          <div className="flex items-center gap-1 text-sm text-gray-500">
            <MapPin className="h-4 w-4 text-orange-500" />
            {car.city}, {car.state}
          </div>

          <div className="flex gap-2 text-xs">
            <Badge variant="secondary" className="bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors">
              {car.transmission}
            </Badge>
            <Badge variant="secondary" className="bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors">
              {car.color}
            </Badge>
          </div>

          <Link href={`/cars/${car.id}`}>
            <Button className="w-full mt-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group">
              Ver Detalhes
              <Eye className="ml-2 h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
