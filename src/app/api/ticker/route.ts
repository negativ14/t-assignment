// app/api/ticker/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  const url =
    "https://portal.tradebrains.in/api/assignment/index/NIFTY/movers/";

  try {
    const res = await fetch(url, { headers: { Accept: "application/json" } });
    const data = await res.json();

    const merged = [...(data.gainers ?? []), ...(data.losers ?? [])];

    // console.log("the merged data is", merged);
    return NextResponse.json({ tickerData: merged }, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to fetch ticker data" },
      { status: 502 }
    );
  }
}
