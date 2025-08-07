import { NextResponse } from "next/server"

export async function GET(request: Request, { params }: { params: { brandId: string } }) {
  try {
    const response = await fetch(`https://parallelum.com.br/fipe/api/v1/carros/marcas/${params.brandId}/modelos`)
    const data = await response.json()

    return NextResponse.json(data.modelos)
  } catch (error) {
    console.error("Error fetching FIPE models:", error)
    return NextResponse.json({ error: "Failed to fetch models" }, { status: 500 })
  }
}
