import { NextResponse } from "next/server"

export async function GET() {
  try {
    const response = await fetch("https://parallelum.com.br/fipe/api/v1/carros/marcas")
    const brands = await response.json()

    return NextResponse.json(brands)
  } catch (error) {
    console.error("Error fetching FIPE brands:", error)
    return NextResponse.json({ error: "Failed to fetch brands" }, { status: 500 })
  }
}
