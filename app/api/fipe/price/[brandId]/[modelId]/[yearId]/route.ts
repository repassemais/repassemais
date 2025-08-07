import { NextResponse } from "next/server"

export async function GET(
  request: Request,
  { params }: { params: { brandId: string; modelId: string; yearId: string } },
) {
  try {
    const response = await fetch(
      `https://parallelum.com.br/fipe/api/v1/carros/marcas/${params.brandId}/modelos/${params.modelId}/anos/${params.yearId}`,
    )
    const price = await response.json()

    return NextResponse.json(price)
  } catch (error) {
    console.error("Error fetching FIPE price:", error)
    return NextResponse.json({ error: "Failed to fetch price" }, { status: 500 })
  }
}
