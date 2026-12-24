/** Many times the longest valid request. */
const MAX_BYTES = 16_384;

/**
 * Returns undefined for anything that is not a small JSON body. Asking for JSON also stops forms
 * on other websites from posting here, because browsers check with the server first.
 */
export async function readJson(request: Request): Promise<unknown> {
  const isJson = request.headers.get("content-type")?.startsWith("application/json");
  if (!isJson || !request.body) return undefined;

  const chunks: Uint8Array[] = [];
  let size = 0;
  for await (const chunk of request.body) {
    size += chunk.byteLength;
    if (size > MAX_BYTES) return undefined;
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return undefined;
  }
}
