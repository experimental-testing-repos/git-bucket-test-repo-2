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
  if (req.method === "GET" && (req.path === "/v2/menu" || req.path === "/menu")) {
    return { status: 200, body: { apiVersion: "v2", items: menuConfig.items } };
  }
  if (req.method === "GET" && req.path === "/v2/health") {
    return { status: 200, body: { ok: true, mode: menuConfig.routerMode, version: menuConfig.apiVersion } };
  }
  return { status: 404, body: { error: "Route not found in router v2", path: req.path } };
  // === ROUTE DISPATCH END ===
}
