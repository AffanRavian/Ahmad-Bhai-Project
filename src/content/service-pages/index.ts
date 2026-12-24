import type { ServicePage, ServiceSlug } from "../types";
import { acInstallation } from "./ac-installation.ts";
import { acRepair } from "./ac-repair.ts";
import { annualContracts } from "./annual-service-contracts.ts";
import { fridgeRepair } from "./fridge-repair.ts";
import { washingMachineRepair } from "./washing-machine-repair.ts";

export const servicePages: Record<ServiceSlug, ServicePage> = {
  "ac-repair": acRepair,
  "ac-installation": acInstallation,
  "fridge-repair": fridgeRepair,
  "washing-machine-repair": washingMachineRepair,
  "annual-service-contracts": annualContracts,
};
