import { NextResponse } from "next/server";
import { getMoonData, getNextMoonPhases } from "@/app/lib/Moon";

export const GET = (req: Request) => {
  const { searchParams } = new URL(req.url);

  const lat = Number(searchParams.get("lat"));
  const lon = Number(searchParams.get("lon"));

  if (
    Number.isNaN(lat) ||
    Number.isNaN(lon) ||
    lat < -90 || lat > 90 ||
    lon < -180 || lon > 180
  ) {
    return NextResponse.json(
      { error: "Invalid latitude or longitude" },
      { status: 400 }
    );
  }

  const now = new Date();

  return NextResponse.json(
    {
      current: getMoonData(now, lat, lon),
      nextPhases: getNextMoonPhases(now),
    },
    {
      headers: { "Cache-Control": "no-store" },
    }
  );
};
