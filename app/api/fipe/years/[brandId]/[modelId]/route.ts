import { NextResponse } from "next/server"

export async function GET(request: Request, { params }: { params: { brandId: string; modelId: string } }) {
  try {
    const response = await fetch(
      `https://parallelum.com.br/fipe/api/v1/carros/marcas/${params.brandId}/modelos/${params.modelId}/anos`,
    )
    const years = await response.json()

    return NextResponse.json(years)
  } catch (error) {
    console.error("Error fetching FIPE years:", error)
    return NextResponse.json({ error: "Failed to fetch years" }, { status: 500 })
  }
}
