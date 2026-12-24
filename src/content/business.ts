import type { Fact } from "./types";

/** The only source for the name and contact details. Everything else reads them from here. */
export const business = {
  name: "Ali Cooling Center",
  city: "Jeddah",
  country: "Saudi Arabia",
  yearsOfExperience: "15+",
  /** International format without spaces. */
  phone: { value: "+966500000000", isPlaceholder: true } satisfies Fact<string>,
  whatsapp: { value: "+966500000000", isPlaceholder: true } satisfies Fact<string>,
  email: { value: "hello@example.com", isPlaceholder: true } satisfies Fact<string>,
  address: {
    value: "Placeholder address, Jeddah, Saudi Arabia",
    isPlaceholder: true,
  } satisfies Fact<string>,
  workingHours: {
    value: "Placeholder working hours",
    isPlaceholder: true,
  } satisfies Fact<string>,
};
