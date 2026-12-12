// Chemin de base pour les assets servis depuis /public.
// GH Pages sert sous /portfoliodyn, Cloudflare Pages sert à la racine.
// La var CF_PAGES=1 est injectée automatiquement par Cloudflare Pages au build.
const isCloudflarePages = process.env.CF_PAGES === "1";
const isProd = process.env.NODE_ENV === "production";

export const basePath = isProd && !isCloudflarePages ? "/portfoliodyn" : "";

export const asset = (path: string) =>
  `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
