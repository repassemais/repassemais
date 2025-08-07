"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import type { FipeBrand, FipeModel, FipeYear, FipePrice } from "@/lib/types"
import { Car, TrendingUp, Calendar, Fuel } from "lucide-react"

export default function FipePage() {
  const [brands, setBrands] = useState<FipeBrand[]>([])
  const [models, setModels] = useState<FipeModel[]>([])
  const [years, setYears] = useState<FipeYear[]>([])
  const [selectedBrand, setSelectedBrand] = useState("")
  const [selectedModel, setSelectedModel] = useState("")
  const [selectedYear, setSelectedYear] = useState("")
  const [priceData, setPriceData] = useState<FipePrice | null>(null)
  const [loading, setLoading] = useState(false)

  // Fetch brands on component mount
  useEffect(() => {
    fetchBrands()
  }, [])

  // Fetch models when brand changes
  useEffect(() => {
    if (selectedBrand) {
      fetchModels(selectedBrand)
      setSelectedModel("")
      setSelectedYear("")
      setModels([])
      setYears([])
      setPriceData(null)
    }
  }, [selectedBrand])

  // Fetch years when model changes
  useEffect(() => {
    if (selectedBrand && selectedModel) {
      fetchYears(selectedBrand, selectedModel)
      setSelectedYear("")
      setPriceData(null)
    }
  }, [selectedModel])

  const fetchBrands = async () => {
    try {
      const response = await fetch("/api/fipe/brands")
      const data = await response.json()
      setBrands(data)
    } catch (error) {
      console.error("Error fetching brands:", error)
    }
  }

  const fetchModels = async (brandId: string) => {
    try {
      const response = await fetch(`/api/fipe/models/${brandId}`)
      const data = await response.json()
      setModels(data)
    } catch (error) {
      console.error("Error fetching models:", error)
    }
  }

  const fetchYears = async (brandId: string, modelId: string) => {
    try {
      const response = await fetch(`/api/fipe/years/${brandId}/${modelId}`)
      const data = await response.json()
      setYears(data)
    } catch (error) {
      console.error("Error fetching years:", error)
    }
  }

  const fetchPrice = async () => {
    if (!selectedBrand || !selectedModel || !selectedYear) return

    setLoading(true)
    try {
      const response = await fetch(`/api/fipe/price/${selectedBrand}/${selectedModel}/${selectedYear}`)
      const data = await response.json()
      setPriceData(data)
    } catch (error) {
      console.error("Error fetching price:", error)
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setSelectedBrand("")
    setSelectedModel("")
    setSelectedYear("")
    setModels([])
    setYears([])
    setPriceData(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <TrendingUp className="h-16 w-16" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Consulta Tabela FIPE</h1>
            <p className="text-xl opacity-90">Consulte o valor do seu veículo de acordo com a tabela FIPE oficial</p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Car className="h-5 w-5" />
                  Consultar Veículo
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Brand Selection */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Marca</label>
                  <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione a marca" />
                    </SelectTrigger>
                    <SelectContent>
                      {brands.map((brand) => (
                        <SelectItem key={brand.codigo} value={brand.codigo}>
                          {brand.nome}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Model Selection */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Modelo</label>
                  <Select value={selectedModel} onValueChange={setSelectedModel} disabled={!selectedBrand}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o modelo" />
                    </SelectTrigger>
                    <SelectContent>
                      {models.map((model) => (
                        <SelectItem key={model.codigo} value={model.codigo.toString()}>
                          {model.nome}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Year Selection */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Ano</label>
                  <Select value={selectedYear} onValueChange={setSelectedYear} disabled={!selectedModel}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o ano" />
                    </SelectTrigger>
                    <SelectContent>
                      {years.map((year) => (
                        <SelectItem key={year.codigo} value={year.codigo}>
                          {year.nome}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={fetchPrice}
                    disabled={!selectedBrand || !selectedModel || !selectedYear || loading}
                    className="flex-1"
                  >
                    {loading ? "Consultando..." : "Consultar FIPE"}
                  </Button>
                  <Button variant="outline" onClick={resetForm}>
                    Limpar
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Result */}
            <Card>
              <CardHeader>
                <CardTitle>Resultado da Consulta</CardTitle>
              </CardHeader>
              <CardContent>
                {priceData ? (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        {priceData.Marca} {priceData.Modelo}
                      </h3>
                      <div className="flex justify-center gap-2 mb-4">
                        <Badge>{priceData.AnoModelo}</Badge>
                        <Badge variant="secondary">{priceData.Combustivel}</Badge>
                      </div>
                    </div>

                    <Separator />

                    <div className="text-center">
                      <p className="text-sm text-gray-600 mb-2">Valor FIPE</p>
                      <p className="text-4xl font-bold text-green-600">{priceData.Valor}</p>
                    </div>

                    <Separator />

                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Código FIPE:</span>
                        <span className="font-medium">{priceData.CodigoFipe}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Mês de Referência:</span>
                        <span className="font-medium">{priceData.MesReferencia}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Combustível:</span>
                        <div className="flex items-center gap-1">
                          <Fuel className="h-4 w-4" />
                          <span className="font-medium">{priceData.Combustivel}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-sm text-blue-800">
                        <strong>Importante:</strong> O valor FIPE é uma referência de mercado e pode variar conforme o
                        estado de conservação, quilometragem e região do veículo.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <TrendingUp className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhuma consulta realizada</h3>
                    <p className="text-gray-600">
                      Selecione a marca, modelo e ano do veículo para consultar o valor FIPE
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Info Section */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Sobre a Tabela FIPE</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="font-semibold mb-2">Referência de Mercado</h3>
                  <p className="text-sm text-gray-600">
                    A tabela FIPE é a principal referência de preços de veículos no Brasil
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="font-semibold mb-2">Atualização Mensal</h3>
                  <p className="text-sm text-gray-600">
                    Os valores são atualizados mensalmente com base em pesquisas de mercado
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Car className="h-8 w-8 text-purple-600" />
                  </div>
                  <h3 className="font-semibold mb-2">Todos os Veículos</h3>
                  <p className="text-sm text-gray-600">
                    Consulte carros, motos e caminhões de todas as marcas e modelos
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
