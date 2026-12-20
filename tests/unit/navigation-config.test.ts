import { describe, expect, it } from "vitest";
import { APP_NAV_GROUPS, APP_NAV_ITEMS, PUBLIC_AND_FLOW_ROUTES } from "@/lib/constants/navigation";

describe("Application route and navigation registry", () => {
  it("registers all 15 Stage 1 routes with unique hrefs and ids", () => {
    const allRoutes = [...PUBLIC_AND_FLOW_ROUTES, ...APP_NAV_ITEMS];
    expect(allRoutes).toHaveLength(15);

    const uniqueHrefs = new Set(allRoutes.map((route) => route.href));
    const uniqueIds = new Set(allRoutes.map((route) => route.id));

    expect(uniqueHrefs.size).toBe(15);
    expect(uniqueIds.size).toBe(15);
  });

  it("assigns 8 Group A high-fidelity views and 7 Group B purposeful previews", () => {
    const allRoutes = [...PUBLIC_AND_FLOW_ROUTES, ...APP_NAV_ITEMS];
    const groupA = allRoutes.filter((route) => route.tier === "group-a-core");
    const groupB = allRoutes.filter((route) => route.tier === "group-b-preview");

    expect(groupA).toHaveLength(8);
    expect(groupB).toHaveLength(7);
  });

  it("exposes exactly 4 primary mobile quick-nav items alongside the More menu trigger", () => {
    const mobilePrimary = APP_NAV_ITEMS.filter((item) => item.mobilePrimary);
    expect(mobilePrimary.map((item) => item.href)).toEqual([
      "/dashboard",
      "/accounts",
      "/transactions",
      "/budgets",
    ]);
    expect(APP_NAV_GROUPS.flatMap((group) => group.items)).toHaveLength(12);
  });
});
