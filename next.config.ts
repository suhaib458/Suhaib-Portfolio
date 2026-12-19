import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/cv/Suhaib_Abuafifeh_CV.pdf", headers: [
      { key: "Content-Disposition", value: 'attachment; filename="Suhaib_Abuafifeh_CV.pdf"' },
      { key: "X-Robots-Tag", value: "noindex" },
    ] }];
  },
  async redirects() {
    return ["suhaib-abuafifeh.vercel.app", "suhaib-portfolio-omega.vercel.app"].map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host.replace(/\./g, "\\.") }],
      destination: "https://www.suhaib.app/:path*",
      permanent: true,
    }));
  },
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
