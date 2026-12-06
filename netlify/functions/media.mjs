import { store } from "../lib/shared.mjs";

// GET /api/media/:id -> an image uploaded from the admin page (pop-up announcement photo)
export default async (req, context) => {
  const id = String(context?.params?.id || new URL(req.url).pathname.split("/").pop() || "");
  if (!/^[A-Z0-9]{8,12}$/.test(id)) return new Response("Not found", { status: 404 });
  const res = await store().getWithMetadata(`media/${id}`, { type: "arrayBuffer" });
  if (!res) return new Response("Not found", { status: 404 });
  return new Response(res.data, {
    headers: {
      "content-type": res.metadata?.contentType || "image/jpeg",
      "cache-control": "public, max-age=31536000, immutable", // ids are never reused
    },
  });
};

export const config = { path: "/api/media/:id" };
