// Cloudflare Pages sert à la racine (flavien.glo.mg).
export const basePath = "";

export const asset = (path: string) =>
  `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
