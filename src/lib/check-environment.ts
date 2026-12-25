import { readServerEnv, readSiteEnv } from "./env";

const describe = (error: unknown) => (error instanceof Error ? error.message : error);

/**
 * Stops the server when the site address is wrong, because no page can work without it.
 * Only the booking form needs the email settings, so a problem there is logged and the pages stay up.
 */
export function checkEnvironment() {
  try {
    readSiteEnv();
  } catch (error) {
    console.error(describe(error));
    process.exit(1);
  }
  try {
    readServerEnv();
  } catch (error) {
    console.error("The booking form cannot send requests until this is fixed.", describe(error));
  }
}
