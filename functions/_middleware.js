export async function onRequest(context) {
  const response = await context.next();
  const url = new URL(context.request.url);

  // Limit cross-origin isolation to the experimental RIFE page only.
  if (url.pathname !== "/rife-video-engine.html") {
    return response;
  }

  const headers = new Headers(response.headers);
  headers.set("Cross-Origin-Opener-Policy", "same-origin");
  headers.set("Cross-Origin-Embedder-Policy", "require-corp");

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}
