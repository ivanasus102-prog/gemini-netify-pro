export default async (request) => {
  const url = new URL(request.url);
  if (url.pathname === "/") {
    return new Response("Gemini proxy OK", { status: 200 });
  }

  const target = new URL(
    url.pathname + url.search,
    "https://generativelanguage.googleapis.com"
  );

  const headers = new Headers();
  for (const name of ["authorization", "x-goog-api-key", "content-type"]) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  const init = { method: request.method, headers };
  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = await request.text();
  }

  const resp = await fetch(target, init);
  return new Response(resp.body, {
    status: resp.status,
    headers: {
      "content-type": resp.headers.get("content-type") || "application/json",
    },
  });
};

export const config = {
  path: "/*",
};
