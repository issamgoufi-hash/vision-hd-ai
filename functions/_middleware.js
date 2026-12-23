export async function onRequest(context) {
  const url = new URL(context.request.url);
  const isRifePage = url.pathname === "/rife-video-engine.html";

  if (isRifePage) {
    console.log("[RIFE MIDDLEWARE] request", {
      method: context.request.method,
      pathname: url.pathname
    });
  }

  let response;
  try {
    response = await context.next();
  } catch (error) {
    if (isRifePage) {
      console.log("[RIFE MIDDLEWARE] context.next() failed", {
        message: error instanceof Error ? error.message : String(error)
      });
    }
    throw error;
  }

  if (!isRifePage) {
    return response;
  }

  const headers = new Headers(response.headers);
  headers.set("Cross-Origin-Opener-Policy", "same-origin");
  headers.set("Cross-Origin-Embedder-Policy", "require-corp");
  headers.set("X-RIFE-Middleware", "executed");

  console.log("[RIFE MIDDLEWARE] response before return", {
    status: response.status,
    originalCOOP: response.headers.get("Cross-Origin-Opener-Policy"),
    originalCOEP: response.headers.get("Cross-Origin-Embedder-Policy"),
    finalCOOP: headers.get("Cross-Origin-Opener-Policy"),
    finalCOEP: headers.get("Cross-Origin-Embedder-Policy")
  });

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}
