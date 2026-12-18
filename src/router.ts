// TODO: stop hand-rolling routing and pick a real router someday
// TODO: add request timeout middleware before next launch
import menuConfig from "../config/menu.json";

export interface RouteRequest {
  method: string;
  path: string;
  headers?: Record<string, string>;
}

export interface RouteResponse {
  status: number;
  body: unknown;
  headers?: Record<string, string>;
}

export function handleRequest(req: RouteRequest): RouteResponse {
  // === ROUTE DISPATCH START ===
  console.log(`[bistro-router] ${req.method} ${req.path} (${menuConfig.routerMode})`);
  if (req.method === "GET" && req.path === "/menu") {
    return { status: 200, body: menuConfig.items, headers: { "X-Logged": "1" } };
  }
  if (req.method === "GET" && req.path === "/health") {
    return { status: 200, body: { ok: true, logged: true, version: menuConfig.apiVersion } };
  }
  console.warn(`[bistro-router] 404 for ${req.path}`);
  return { status: 404, body: { error: "Not found (logged)", path: req.path } };
  // === ROUTE DISPATCH END ===
}
