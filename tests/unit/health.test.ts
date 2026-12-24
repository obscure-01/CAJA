import { describe, expect, it } from "vitest";
import { GET } from "@/app/api/health/route";

describe("GET /api/health", () => {
  it("returns HTTP 200 with minimal status payload and no-store cache control", async () => {
    const response = await GET();
    const payload = (await response.json()) as Record<string, unknown>;

    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    expect(payload).toEqual({
      data: {
        status: "ok",
      },
    });
    expect(Object.keys(payload)).toEqual(["data"]);
  });
});
