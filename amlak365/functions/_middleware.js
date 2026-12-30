const legacyServiceRoutes = {
  buy: "/buy/",
  sell: "/sell/",
  rent: "/rent/",
  "buy-factory": "/buy-factory/",
  exchange: "/exchange/",
  "construction-partnership": "/construction-partnership/",
  "villa-garden": "/villa-garden/",
  "property-management": "/property-management/",
  "meeting-hall": "/meeting-hall/",
  "celebration-venue": "/celebration-venue/",
  "hotel-booking": "/hotel-booking/",
};

export async function onRequest(context) {
  const request = context.request;
  const url = new URL(request.url);
  const pathname = url.pathname;

  // Keep the dedicated hotel acquisition page as its canonical destination.
  if (
    pathname === "/buy-hotel" ||
    pathname === "/buy-hotel/" ||
    pathname === "/urmia-realestate/urmia-realestate/buy-hotel" ||
    pathname === "/urmia-realestate/urmia-realestate/buy-hotel/"
  ) {
    url.pathname = "/urmia-realestate/buy-hotel/";
    return Response.redirect(url.toString(), 301);
  }

  // Redirect legacy indexed service URLs to the actual canonical pages.
  const legacyPrefix = "/urmia-realestate/";
  if (pathname.startsWith(legacyPrefix)) {
    const legacySlug = pathname.slice(legacyPrefix.length).replace(/\/+$/, "");
    const destination = legacyServiceRoutes[legacySlug];
    if (destination) {
      url.pathname = destination;
      return Response.redirect(url.toString(), 301);
    }
  }

  // Static export generates directory indexes; normalize page URLs only.
  const lastSegment = pathname.split("/").filter(Boolean).pop() || "";
  const isFileRequest = lastSegment.includes(".");
  if (pathname !== "/" && !pathname.endsWith("/") && !isFileRequest) {
    url.pathname = `${pathname}/`;
    return Response.redirect(url.toString(), 308);
  }

  if (pathname === "/urmia-realestate/" || pathname.startsWith("/urmia-realestate/")) {
    return context.env.ASSETS.fetch(request);
  }

  return context.next();
}
