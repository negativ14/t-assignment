import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const keyword = searchParams.get("keyword") || "no-stock";

    const url = `https://portal.tradebrains.in/api/assignment/search?keyword=${keyword}&length=5`;

    const response = await fetch(url, { method: "GET" });
    const data = await response.json();

    // console.log("the data fetched is search", data);
    return NextResponse.json(
      { message: "Search value fetched succesfully", searchValue: data },
      { status: 200 }
    );
  } catch (error) {
    // console.log("teh error is", error);
    return NextResponse.json(
      { error: "Error while fetching Search value" },
      { status: 500 }
    );
  }
}
