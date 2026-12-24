import type { Fact } from "./types";

export type Business = {
  name: string;
  city: string;
  yearsOfExperience: string;
  phone: Fact;
  whatsapp: Fact;
  email: Fact;
  address: Fact;
  workingHours: Fact;
  mapLocation: Fact;
};

/** The only source for the name and contact details. Everything else reads them from here. */
export const business: Business = {
  name: "Ali Cooling Center",
  city: "Jeddah",
  yearsOfExperience: "15+",
  /** Phone numbers: international format without spaces. */
  phone: { value: "+966500000000", isPlaceholder: true },
  whatsapp: { value: "+966500000000", isPlaceholder: true },
  email: { value: "hello@example.com", isPlaceholder: true },
  /** The address and working hours stay hidden in production while they are placeholders. */
  address: { value: "Street, district, Jeddah", isPlaceholder: true },
  workingHours: { value: "Days and hours", isPlaceholder: true },
  /** What the map searches for. Use the exact address or Google listing name here. */
  mapLocation: { value: "Jeddah, Saudi Arabia", isPlaceholder: true },
};
