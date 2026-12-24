import { areas } from "@/content/areas";

/** "Al Faisaliyyah, Ash Shati and Ar Rawdah" */
export const areaNames = new Intl.ListFormat("en-GB").format(areas.map(({ name }) => name));
