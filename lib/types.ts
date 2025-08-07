export interface Car {
  id: string
  brand: string
  model: string
  year: number
  fuel: string
  price: number
  mileage: number
  color: string
  transmission: string
  description: string
  images: string[]
  city: string
  state: string
  fipeCode?: string
  fipePrice?: number
}

export interface FipeBrand {
  codigo: string
  nome: string
}

export interface FipeModel {
  codigo: number
  nome: string
}

export interface FipeYear {
  codigo: string
  nome: string
}

export interface FipePrice {
  Valor: string
  Marca: string
  Modelo: string
  AnoModelo: number
  Combustivel: string
  CodigoFipe: string
  MesReferencia: string
  TipoVeiculo: number
  SiglaCombustivel: string
}

export interface FilterState {
  brand: string
  model: string
  yearFrom: string
  yearTo: string
  priceFrom: string
  priceTo: string
  fuel: string
  transmission: string
  city: string
  state: string
}
