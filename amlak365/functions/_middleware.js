export async function onRequest(context) {
  const request = context.request;
  const url = new URL(request.url);
  const pathname = url.pathname;

  // Preserve Vercel's public-path redirect while keeping framework and file routes untouched.
  const isExcluded =
    /^\/(?:urmia-realestate(?:\/|$)|_next(?:\/|$)|api(?:\/|$)|favicon\.ico$)/.test(pathname) ||
    pathname.includes(".");

  if (!isExcluded && !pathname.startsWith("/urmia-realestate/")) {
    const destination = new URL(request.url);
    destination.pathname = `/urmia-realestate${pathname.endsWith("/") ? pathname : pathname}`;
    return Response.redirect(destination.toString(), 301);
  }

  // The old Vercel rewrite served /urmia-realestate/* from the matching root export.
  if (pathname.startsWith("/urmia-realestate/")) {
    const assetUrl = new URL(request.url);
    assetUrl.pathname = pathname.replace(/^\/urmia-realestate(?=\/)/, "") || "/";
    return context.env.ASSETS.fetch(new Request(assetUrl, request));
  }

  return context.next();
}
