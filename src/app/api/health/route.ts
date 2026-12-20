import { NextResponse } from "next/server";

/**
 * Minimal non-sensitive operational health check.
 * Exposes zero environment variables, dependency versions, host details, or user metadata.
 */
export async function GET() {
  return NextResponse.json(
    {
      data: {
        status: "ok",
      },
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}
