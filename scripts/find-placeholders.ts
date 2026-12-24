/** Returns the path of every object marked `isPlaceholder: true` inside a content value. */
export function findPlaceholders(value: unknown, path: string): string[] {
  if (typeof value !== "object" || value === null) return [];

  const own = "isPlaceholder" in value && value.isPlaceholder === true ? [path] : [];
  const nested = Object.entries(value).flatMap(([key, child]) =>
    findPlaceholders(child, Array.isArray(value) ? `${path}[${key}]` : `${path}.${key}`),
  );
  return [...own, ...nested];
}
