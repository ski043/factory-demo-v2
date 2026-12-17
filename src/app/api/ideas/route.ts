import { store } from "@/lib/ideas";

export const dynamic = "force-dynamic";

export function GET(): Response {
  return Response.json({ ideas: store.list() });
}
