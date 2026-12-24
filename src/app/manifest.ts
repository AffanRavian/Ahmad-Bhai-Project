import type { MetadataRoute } from "next";
import { business } from "@/content/business";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: business.name,
    start_url: "/",
    icons: [192, 512].map((size) => ({
      src: `/icons/icon-${size}.png`,
      sizes: `${size}x${size}`,
      type: "image/png",
    })),
  };
}
