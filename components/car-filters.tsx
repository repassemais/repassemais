"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { FilterState } from "@/lib/types"
import { carBrands, fuelTypes, transmissionTypes, brazilianStates } from "@/lib/mock-data"
import { Filter, X } from "lucide-react"

interface CarFiltersProps {
  filters: FilterState
  onFiltersChange: (filters: FilterState) => void
  onClearFilters: () => void
}

export default function CarFilters({ filters, onFiltersChange, onClearFilters }: CarFiltersProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    onFiltersChange({
      ...filters,
      [key]: value,
    })
  }

  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 30 }, (_, i) => currentYear - i)

  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filtros
          </CardTitle>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={onClearFilters} className="text-sm bg-transparent">
              <X className="h-4 w-4 mr-1" />
              Limpar
            </Button>
            <Button variant="outline" size="sm" onClick={() => setIsOpen(!isOpen)} className="md:hidden">
              {isOpen ? "Fechar" : "Abrir"}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className={`space-y-4 ${isOpen ? "block" : "hidden md:block"}`}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {/* Marca */}
          <div className="space-y-2">
            <Label htmlFor="brand">Marca</Label>
            <Select value={filters.brand} onValueChange={(value) => handleFilterChange("brand", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Todas as marcas" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as marcas</SelectItem>
                {carBrands.map((brand) => (
                  <SelectItem key={brand} value={brand}>
                    {brand}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Modelo */}
          <div className="space-y-2">
            <Label htmlFor="model">Modelo</Label>
            <Input
              id="model"
              placeholder="Digite o modelo"
              value={filters.model}
              onChange={(e) => handleFilterChange("model", e.target.value)}
            />
          </div>

          {/* Ano De */}
          <div className="space-y-2">
            <Label htmlFor="yearFrom">Ano de</Label>
            <Select value={filters.yearFrom} onValueChange={(value) => handleFilterChange("yearFrom", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Ano mínimo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Qualquer</SelectItem>
                {years.map((year) => (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Ano Até */}
          <div className="space-y-2">
            <Label htmlFor="yearTo">Ano até</Label>
            <Select value={filters.yearTo} onValueChange={(value) => handleFilterChange("yearTo", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Ano máximo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Qualquer</SelectItem>
                {years.map((year) => (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Preço De */}
          <div className="space-y-2">
            <Label htmlFor="priceFrom">Preço de</Label>
            <Input
              id="priceFrom"
              type="number"
              placeholder="R$ 0"
              value={filters.priceFrom}
              onChange={(e) => handleFilterChange("priceFrom", e.target.value)}
            />
          </div>

          {/* Preço Até */}
          <div className="space-y-2">
            <Label htmlFor="priceTo">Preço até</Label>
            <Input
              id="priceTo"
              type="number"
              placeholder="R$ 999.999"
              value={filters.priceTo}
              onChange={(e) => handleFilterChange("priceTo", e.target.value)}
            />
          </div>

          {/* Combustível */}
          <div className="space-y-2">
            <Label htmlFor="fuel">Combustível</Label>
            <Select value={filters.fuel} onValueChange={(value) => handleFilterChange("fuel", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Todos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                {fuelTypes.map((fuel) => (
                  <SelectItem key={fuel} value={fuel}>
                    {fuel}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Câmbio */}
          <div className="space-y-2">
            <Label htmlFor="transmission">Câmbio</Label>
            <Select value={filters.transmission} onValueChange={(value) => handleFilterChange("transmission", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Todos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                {transmissionTypes.map((transmission) => (
                  <SelectItem key={transmission} value={transmission}>
                    {transmission}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Estado */}
          <div className="space-y-2">
            <Label htmlFor="state">Estado</Label>
            <Select value={filters.state} onValueChange={(value) => handleFilterChange("state", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Todos os estados" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os estados</SelectItem>
                {brazilianStates.map((state) => (
                  <SelectItem key={state} value={state}>
                    {state}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Cidade */}
          <div className="space-y-2">
            <Label htmlFor="city">Cidade</Label>
            <Input
              id="city"
              placeholder="Digite a cidade"
              value={filters.city}
              onChange={(e) => handleFilterChange("city", e.target.value)}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
