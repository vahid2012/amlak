export async function onRequest(context) {
  const request = context.request;
  const url = new URL(request.url);
  const pathname = url.pathname;

  // Redirect legacy and malformed hotel URLs to the canonical hotel landing page.
  if (
    pathname === "/buy-hotel" ||
    pathname === "/buy-hotel/" ||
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

  // All other exported Next.js routes live at the site root.
  return context.next();
}
