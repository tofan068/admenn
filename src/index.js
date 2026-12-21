export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({
        ok: true,
        db: Boolean(env.DB),
        bucket: Boolean(env.BUCKET),
      });
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response("admen worker is running", { status: 200 });
  },

  async scheduled(event, env, ctx) {
    // Cron job placeholder
  },
};
