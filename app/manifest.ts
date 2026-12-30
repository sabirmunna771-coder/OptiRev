import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "OptiRev Healthcare", short_name: "OptiRev",
    description: "Medical billing, coding, credentialing and RCM for US practices.",
    start_url: "/", display: "standalone", background_color: "#ffffff", theme_color: "#1e3a8a",
    icons: [{ src: "/images/optirev-logo.svg", sizes: "429x207", type: "image/svg+xml" }],
  };
}
