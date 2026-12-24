/** Next.js runs this once when the server starts, before it accepts requests. */
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { checkEnvironment } = await import("./lib/check-environment");
    checkEnvironment();
  }
}
