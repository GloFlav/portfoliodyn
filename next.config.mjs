/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === "production";
const isCloudflarePages = process.env.CF_PAGES === "1";

const nextConfig = {
  output: "export",
  basePath: isProd && !isCloudflarePages ? "/portfoliodyn" : "",
  assetPrefix: isProd && !isCloudflarePages ? "/portfoliodyn/" : "",
  trailingSlash: true,
  images: {
    // next/image loader désactivé : GH Pages n'a pas de serveur pour l'optimiseur.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
        pathname: "/GloFlav/**",
      },
      {
        protocol: "https",
        hostname: "placehold.co",
      },
    ],
  },
};

export default nextConfig;
