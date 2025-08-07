"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Car, Search, Loader2, Upload, X, Plus, CheckCircle, AlertCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import FadeIn from "@/components/animations/fade-in"
import { formatPrice } from "@/lib/utils"

interface VehicleData {
  plate: string
  brand: string
  model: string
  year: number
  fuel: string
  color: string
  chassisNumber: string
  engineNumber: string
  renavam: string
  features: string[]
}

export default function NewVehiclePage() {
  const router = useRouter()
  const [plate, setPlate] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const [vehicleData, setVehicleData] = useState<VehicleData | null>(null)
  const [formData, setFormData] = useState({
    transmission: "",
    mileage: "",
    price: "",
    description: "",
    images: [] as string[]
  })
  const [searchError, setSearchError] = useState("")

  const handlePlateSearch = async () => {
    if (!plate || plate.length < 7) {
      setSearchError("Digite uma placa válida")
      return
    }

    setIsSearching(true)
    setSearchError("")

    try {
      const response = await fetch(`/api/vehicle/plate/${plate}`)
      const data = await response.json()

      if (response.ok) {
        setVehicleData(data)
      } else {
        setSearchError(data.error || "Erro ao buscar dados do veículo")
      }
    } catch (error) {
      setSearchError("Erro de conexão. Tente novamente.")
    } finally {
      setIsSearching(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Aqui você salvaria o veículo no banco de dados
    console.log("Salvando veículo:", { ...vehicleData, ...formData })
    router.push("/dashboard/vehicles")
  }

  const formatPlate = (value: string) => {
    const cleaned = value.replace(/[^A-Z0-9]/g, "")
    if (cleaned.length <= 3) return cleaned
    if (cleaned.length <= 7) return `${cleaned.slice(0, 3)}-${cleaned.slice(3)}`
    return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 7)}`
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <FadeIn>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
              <Car className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Cadastrar Novo Veículo</h1>
              <p className="text-gray-600">Digite a placa para buscar os dados automaticamente</p>
            </div>
          </div>
        </FadeIn>

        {/* Plate Search */}
        <FadeIn delay={0.2}>
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5 text-orange-500" />
                Buscar por Placa
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <div className="flex-1">
                  <Label htmlFor="plate">Placa do Veículo</Label>
                  <Input
                    id="plate"
                    placeholder="ABC-1234"
                    value={plate}
                    onChange={(e) => setPlate(formatPlate(e.target.value.toUpperCase()))}
                    className="text-lg font-mono"
                    maxLength={8}
                  />
                </div>
                <div className="flex items-end">
                  <Button 
                    onClick={handlePlateSearch}
                    disabled={isSearching || !plate}
                    className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
                  >
                    {isSearching ? (
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    ) : (
                      <Search className="h-4 w-4 mr-2" />
                    )}
                    Buscar
                  </Button>
                </div>
              </div>

              {searchError && (
                <Alert className="mt-4 border-red-200 bg-red-50">
                  <AlertCircle className="h-4 w-4 text-red-500" />
                  <AlertDescription className="text-red-700">
                    {searchError}
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        </FadeIn>

        {/* Vehicle Data */}
        {vehicleData && (
          <FadeIn delay={0.4}>
            <Card className="border-0 shadow-lg border-l-4 border-l-green-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-700">
                  <CheckCircle className="h-5 w-5" />
                  Dados Encontrados
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Marca</Label>
                    <p className="text-lg font-semibold">{vehicleData.brand}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Modelo</Label>
                    <p className="text-lg font-semibold">{vehicleData.model}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Ano</Label>
                    <p className="text-lg font-semibold">{vehicleData.year}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Combustível</Label>
                    <p className="text-lg font-semibold">{vehicleData.fuel}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Cor</Label>
                    <p className="text-lg font-semibold">{vehicleData.color}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-600">RENAVAM</Label>
                    <p className="text-lg font-semibold font-mono">{vehicleData.renavam}</p>
                  </div>
                </div>

                {vehicleData.features.length > 0 && (
                  <div className="mt-4">
                    <Label className="text-sm font-medium text-gray-600 mb-2 block">Equipamentos</Label>
                    <div className="flex flex-wrap gap-2">
                      {vehicleData.features.map((feature, index) => (
                        <Badge key={index} variant="secondary" className="bg-green-100 text-green-700">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </FadeIn>
        )}

        {/* Additional Form */}
        {vehicleData && (
          <FadeIn delay={0.6}>
            <form onSubmit={handleSubmit}>
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Informações Adicionais</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="transmission">Câmbio</Label>
                      <Select value={formData.transmission} onValueChange={(value) => setFormData({...formData, transmission: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione o câmbio" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="manual">Manual</SelectItem>
                          <SelectItem value="automatic">Automático</SelectItem>
                          <SelectItem value="cvt">CVT</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="mileage">Quilometragem</Label>
                      <Input
                        id="mileage"
                        type="number"
                        placeholder="Ex: 50000"
                        value={formData.mileage}
                        onChange={(e) => setFormData({...formData, mileage: e.target.value})}
                      />
                    </div>

                    <div>
                      <Label htmlFor="price">Preço de Venda</Label>
                      <Input
                        id="price"
                        type="number"
                        placeholder="Ex: 85000"
                        value={formData.price}
                        onChange={(e) => setFormData({...formData, price: e.target.value})}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="description">Descrição</Label>
                    <Textarea
                      id="description"
                      placeholder="Descreva o estado do veículo, histórico, etc..."
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      rows={4}
                    />
                  </div>

                  <div>
                    <Label>Fotos do Veículo</Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-orange-400 transition-colors">
                      <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 mb-2">Clique para fazer upload ou arraste as fotos aqui</p>
                      <p className="text-sm text-gray-500">PNG, JPG até 10MB cada (máximo 20 fotos)</p>
                      <Button type="button" variant="outline" className="mt-4">
                        <Plus className="h-4 w-4 mr-2" />
                        Adicionar Fotos
                      </Button>
                    </div>
                  </div>

                  <div className="flex gap-4 pt-6">
                    <Button 
                      type="submit" 
                      className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
                    >
                      Cadastrar Veículo
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => router.back()}
                    >
                      Cancelar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </form>
          </FadeIn>
        )}
      </div>
    </div>
  )
}
