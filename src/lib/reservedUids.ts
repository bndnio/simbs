import nextConfig from "../../next.config"

// UIDs a page can't use, because its URL already goes somewhere else or is
// kept for later
export async function getReservedUids() {
  const redirects = (await nextConfig.redirects?.()) ?? []
  return new Set([
    "admin",
    "api",
    "preview",
    ...redirects.map(({ source }) => source.slice(1)),
  ])
}
