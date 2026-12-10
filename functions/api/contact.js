import { handle } from "../../server/handler.mjs";
export function onRequest({ request, env }) {
  return handle(
    request,
    env,
    request.headers.get("cf-connecting-ip") || "local",
  );
}
