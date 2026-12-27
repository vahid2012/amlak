export async function onRequest(context) {
  const request = context.request;
  const pathname = new URL(request.url).pathname;

  // Next.js static export emits these pages under /urmia-realestate/*.
  // Keep the public path unchanged so ASSETS can resolve the generated file.
  if (pathname === "/urmia-realestate" || pathname.startsWith("/urmia-realestate/")) {
    return context.env.ASSETS.fetch(request);
  }

  // All other exported Next.js routes live at the site root
  // (for example /districts/*, /buy/*, /blog/* and /).
  // Do not redirect them into a path that does not exist in the export.
  return context.next();
}
