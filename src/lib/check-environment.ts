import { readServerEnv, readSiteEnv } from "./env";

/** Stops the server with a readable message when its configuration is wrong. */
export function checkEnvironment() {
  try {
    readSiteEnv();
    readServerEnv();
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }
}
