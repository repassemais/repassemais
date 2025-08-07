import { NextResponse } from "next/server"

// Simulação de API para buscar dados do veículo pela placa
export async function GET(request: Request, { params }: { params: { plate: string } }) {
  try {
    // Em produção, aqui você faria a integração com APIs como:
    // - DETRAN
    // - SNG (Sistema Nacional de Gravames)
    // - Consulta de multas
    // - Histórico do veículo
    
    const plate = params.plate.replace(/[^A-Z0-9]/g, "")
    
    // Simulação de dados retornados pela API
    const mockVehicleData = {
      plate: params.plate,
      brand: "Toyota",
      model: "Corolla XEI",
      year: 2022,
      fuel: "Flex",
      color: "Prata",
      chassisNumber: "9BR53ZEC4M8123456",
      engineNumber: "2ZR1234567",
      renavam: "12345678901",
      category: "Particular",
      restrictions: [],
      fines: [],
      ipva: {
        status: "Pago",
        year: 2024
      },
      licensing: {
        status: "Em dia",
        expirationDate: "2024-12-31"
      },
      features: [
        "Ar condicionado",
        "Direção hidráulica",
        "Vidros elétricos",
        "Travas elétricas",
        "Airbag duplo",
        "ABS",
        "Som original"
      ]
    }

    // Simular delay da API
    await new Promise(resolve => setTimeout(resolve, 1500))

    return NextResponse.json(mockVehicleData)
  } catch (error) {
    console.error("Error fetching vehicle data:", error)
    return NextResponse.json({ error: "Failed to fetch vehicle data" }, { status: 500 })
  }
}
