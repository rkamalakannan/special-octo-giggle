import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const origin = searchParams.get("origin");
  const destination = searchParams.get("destination");
  const date = searchParams.get("date");
  const adults = parseInt(searchParams.get("adults") || "1");

  if (!origin || !destination || !date) {
    return NextResponse.json(
      { error: "Missing required parameters: origin, destination, date" },
      { status: 400 }
    );
  }

  const mockPrices = {
    flight: adults * 120 + Math.floor(Math.random() * 100),
    dayTrain: adults * 75,
    nightTrain: adults * 95,
  };

  return NextResponse.json({
    origin,
    destination,
    date,
    adults,
    prices: mockPrices,
    hotelPerNight: 120,
    updatedAt: new Date().toISOString(),
  });
}