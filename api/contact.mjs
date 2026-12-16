import { handle } from "../server/handler.mjs";
const endpoint = {
  fetch(request) {
    const ip =
      request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
      "local";
    return handle(request, process.env, ip);
  },
};

export default endpoint;
