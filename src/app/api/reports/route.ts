import { NextRequest, NextResponse } from "next/server";
import { addReport, getRecentReports } from "@/lib/store";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { crossingId, crossingName, direction, travelMode, waitMinutes, notes } = body;

    if (!crossingId || !crossingName || !direction || !travelMode || waitMinutes == null) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (typeof waitMinutes !== "number" || waitMinutes < 0 || waitMinutes > 600) {
      return NextResponse.json(
        { error: "Invalid wait time" },
        { status: 400 }
      );
    }

    const report = addReport({
      crossingId,
      crossingName,
      direction,
      travelMode,
      waitMinutes,
      notes: notes || undefined,
    });

    return NextResponse.json({ success: true, report }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to process report" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const crossingId = searchParams.get("crossingId") || undefined;
  const reports = getRecentReports(crossingId);
  return NextResponse.json({ reports });
}
