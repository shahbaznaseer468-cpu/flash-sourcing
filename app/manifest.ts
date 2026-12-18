import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Flash Sourcing — China Product Sourcing & Freight",
    short_name: "Flash Sourcing",
    description:
      "Your sourcing partner for product discovery in China and sea, air, and express freight coordination.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#b91c1c",
    icons: [
      {
        src: "/logo.png",
        sizes: "any",
        type: "image/png",
      },
    ],
  };
}
