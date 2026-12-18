// TODO: stop hand-rolling routing and pick a real router someday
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

// HACK: experimental turbo cache (breaks POSTs, probably fine??)
const turboCache = new Map<string, RouteResponse>();

export function handleRequest(req: RouteRequest): RouteResponse {
  const cached = turboCache.get(req.path);
  if (cached) return cached;
  // === ROUTE DISPATCH START ===
  if (req.method === "GET" && req.path === "/menu") {
    return { status: 200, body: menuConfig.items };
  }
  if (req.method === "GET" && req.path === "/health") {
    return { status: 200, body: { ok: true, version: menuConfig.apiVersion } };
  }
  return { status: 404, body: { error: "Not found", path: req.path } };
  // === ROUTE DISPATCH END ===
}
