import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("keeps the Game Retrô Ultra page at /retro and the GelaCar checkout at /checkout", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/retro").at(-1)?.routeId).toBe("/retro");
    expect(router.matchRoutes("/checkout").at(-1)?.routeId).toBe("/checkout");
  });

  it("matches the Italian projector page at /projetor3", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/projetor3").at(-1)?.routeId).toBe("/projetor3");
  });

  it("keeps AquaClean at /aquaclean without replacing the home offer", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/aquaclean").at(-1)?.routeId).toBe("/aquaclean");
    expect(router.matchRoutes("/").at(-1)?.routeId).toBe("/");
  });
});
