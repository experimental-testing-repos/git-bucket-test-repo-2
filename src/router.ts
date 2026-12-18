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
  const corsHeaders = menuConfig.corsEnabled ? { "Access-Control-Allow-Origin": "*" } : {};
  if (req.method === "OPTIONS") {
    return { status: 204, body: null, headers: corsHeaders };
  }
  if (req.method === "GET" && req.path === "/menu") {
    return { status: 200, body: menuConfig.items, headers: corsHeaders };
  }
  if (req.method === "GET" && req.path === "/health") {
    return { status: 200, body: { ok: true, cors: menuConfig.corsEnabled }, headers: corsHeaders };
  }
  return { status: 404, body: { error: "Not found", path: req.path }, headers: corsHeaders };
  // === ROUTE DISPATCH END ===
}
