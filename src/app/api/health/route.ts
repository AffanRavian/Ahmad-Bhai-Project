export const dynamic = "force-dynamic";

/** Used by the Docker health check. */
export function GET() {
  return Response.json({ status: "ok" });
}
