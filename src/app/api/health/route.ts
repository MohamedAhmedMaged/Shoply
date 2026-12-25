import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();
    const dbReady = mongoose.connection.readyState === 1;
    return NextResponse.json(
      {
        status: dbReady ? "ok" : "degraded",
        db: dbReady ? "connected" : "disconnected",
        timestamp: new Date().toISOString(),
      },
      { status: dbReady ? 200 : 503 },
    );
  } catch {
    return NextResponse.json(
      {
        status: "error",
        db: "unreachable",
        timestamp: new Date().toISOString(),
      },
      { status: 503 },
    );
  }
}
