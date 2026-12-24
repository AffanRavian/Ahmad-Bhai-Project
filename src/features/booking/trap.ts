/** A field people never see. If it comes back filled in, a program filled in the form. */
export const TRAP_FIELD = "website";

export function isTrapped(values: unknown): boolean {
  return (
    typeof values === "object" &&
    values !== null &&
    TRAP_FIELD in values &&
    values[TRAP_FIELD] !== ""
  );
}
