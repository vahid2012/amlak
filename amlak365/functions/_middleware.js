export async function onRequest(context) {
  const request = context.request;
  const url = new URL(request.url);
  const pathname = url.pathname;

  // Permanently redirect the accidentally duplicated hotel route to its canonical URL.
  if (
    pathname === "/urmia-realestate/urmia-realestate/buy-hotel" ||
    pathname === "/urmia-realestate/urmia-realestate/buy-hotel/"
  ) {
    url.pathname = "/urmia-realestate/buy-hotel";
    return Response.redirect(url.toString(), 301);
  }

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
