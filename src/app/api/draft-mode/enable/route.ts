import {defineEnableDraftMode} from "next-sanity/draft-mode";
import {client} from "@/sanity/lib/client";
import {token} from "@/sanity/lib/token";

const {GET: enableDraftMode} = defineEnableDraftMode({
  client: client.withConfig({token: token || undefined}),
});

export async function GET(request: Request) {
  if (!token) {
    return new Response(
      "Draft preview needs SANITY_API_READ_TOKEN on this deployment. Add it in Vercel, then redeploy.",
      {status: 500, headers: {"content-type": "text/plain; charset=utf-8"}},
    );
  }
  return enableDraftMode(request);
}
