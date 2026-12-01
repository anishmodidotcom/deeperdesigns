import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Deeper Designs",
    short_name: "dd/studio",
    description:
      "Custom digital tools, sites, and operational systems for Indian businesses. Designed carefully and shipped in weeks.",
    start_url: "/",
    display: "standalone",
    background_color: "#0B0A10",
    theme_color: "#0B0A10",
    // v45: the dd/ mark (paper dd, lime slash, ink square). v30.2: raster copies live in
    // public/ rather than being the app/ file-convention icons, because a
    // manifest is fetched as a plain URL and the file-convention routes
    // carry a build hash.
    icons: [
      {
        src: "/icon-192.png",
        type: "image/png",
        sizes: "192x192",
      },
      {
        src: "/icon-512.png",
        type: "image/png",
        sizes: "512x512",
      },
    ],
  };
}
