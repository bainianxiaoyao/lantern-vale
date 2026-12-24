// Lantern Vale — entry point for make.fun
// Serves the self-contained game in game/index.html.
// No dependencies; works with Deno or Bun. The game itself needs no build step.

const html = await Deno.readTextFile(new URL("./game/index.html", import.meta.url));

Deno.serve({ port: 8000 }, () => {
  return new Response(html, {
    headers: { "content-type": "text/html; charset=utf-8" },
  });
});
