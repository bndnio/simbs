import type { NextRequest } from "next/server"
import { redirectToPreviewURL } from "@prismicio/next"
import { createClient } from "@/prismicio"

// Prismic's preview settings point here. Without a preview token this
// redirects to the home page.
export async function GET(request: NextRequest) {
  return redirectToPreviewURL({ client: createClient(), request })
}
