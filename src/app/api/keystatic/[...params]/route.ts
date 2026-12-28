import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

// Обробник створюється під час запиту, а не під час збірки:
// інакше збірка падає, поки змінних Keystatic ще немає.
function handle(method: "GET" | "POST", request: Request) {
  try {
    return makeRouteHandler({ config })[method](request);
  } catch (error) {
    console.error(error);
    return new Response("Keystatic is not configured yet.", { status: 500 });
  }
}

export function GET(request: Request) {
  return handle("GET", request);
}

export function POST(request: Request) {
  return handle("POST", request);
}
