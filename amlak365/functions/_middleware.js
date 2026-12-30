export async function onRequest(context) {
  const request = context.request;
  const url = new URL(request.url);
  const pathname = url.pathname;

  // Redirect legacy and duplicated hotel URLs to the canonical landing page.
  if (
    pathname === "/buy-hotel" ||
    pathname === "/buy-hotel/" ||
    pathname === "/urmia-realestate/urmia-realestate/buy-hotel" ||
    pathname === "/urmia-realestate/urmia-realestate/buy-hotel/"
  ) {
    url.pathname = "/urmia-realestate/buy-hotel/";
    return Response.redirect(url.toString(), 301);
  }

  // Static export now generates directory indexes (route/index.html).
  // Normalize page URLs to a trailing slash while leaving files untouched.
  const lastSegment = pathname.split("/").filter(Boolean).pop() || "";
  const isFileRequest = lastSegment.includes(".");
  if (pathname !== "/" && !pathname.endsWith("/") && !isFileRequest) {
    url.pathname = `${pathname}/`;
    return Response.redirect(url.toString(), 308);
  }

  // Route the Urmia landing pages through the Pages asset binding.
  if (pathname === "/urmia-realestate/" || pathname.startsWith("/urmia-realestate/")) {
    return context.env.ASSETS.fetch(request);
  }

  return context.next();
}
