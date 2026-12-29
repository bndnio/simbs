// Creates a `page` document for each page that used to be its own content
// type, in Prismic's migration release for review before publishing.
//
//   node scripts/migrate-pages.ts            # dry run: shows what it would create
//   PRISMIC_WRITE_TOKEN=... node scripts/migrate-pages.ts --write
//
// Use --write once. The script only sees published pages, not ones waiting in
// the migration release, so a second run would create them again. If a run
// fails partway, delete the pages it created in Prismic before trying again.

import {
  createClient,
  createMigration,
  createWriteClient,
} from "@prismicio/client"
import prismicConfig from "../prismic.config.json" with { type: "json" }
import {
  legacyPages,
  toPageData,
  unsupportedSlices,
} from "../src/lib/legacyPages.ts"

const { repositoryName } = prismicConfig
const write = process.argv.includes("--write")

// Slices are sent without the IDs and labels the old documents carried, and
// broken document links use the placeholder the Migration API expects
function forMigration(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(forMigration)
  if (!value || typeof value !== "object") return value
  const object = value as Record<string, unknown>
  if (object.link_type === "Document" && object.isBroken) {
    return { link_type: "Document", id: "_____broken_____", isBroken: true }
  }
  if ("slice_type" in object) {
    const { slice_type, variation, primary, items } = object
    return {
      slice_type,
      variation,
      primary: forMigration(primary),
      items: forMigration(items),
    }
  }
  return Object.fromEntries(
    Object.entries(object).map(([key, field]) => [key, forMigration(field)])
  )
}

const client = createClient(repositoryName)
const existingPages = new Set(
  (await client.getAllByType("page")).map((page) => page.uid)
)
const migration = createMigration()
let incomplete = false

for (const { uid, type, metaTitle } of legacyPages) {
  if (existingPages.has(uid)) {
    console.log(`skip  /${uid}: a page with this UID already exists`)
    continue
  }
  const legacy = await client.getSingle(type)
  if (unsupportedSlices(legacy).length) incomplete = true
  const data = forMigration(toPageData(legacy, metaTitle))
  const slices = (data as { slices: { slice_type: string }[] }).slices
  console.log(
    `create /${uid} from ${type}: ${slices.length} slices (${slices.map((slice) => slice.slice_type).join(", ")})`
  )
  migration.createDocument(
    { type: "page", uid, lang: legacy.lang, tags: legacy.tags, data } as never,
    metaTitle
  )
}

if (incomplete) {
  console.error(
    "\nStopped: the slices left out above would be lost. Remove them from the old pages or add them to the page type first."
  )
  process.exitCode = 1
} else if (!write) {
  console.log(
    "\nDry run. Add --write to create these in the migration release."
  )
} else {
  const writeToken = process.env.PRISMIC_WRITE_TOKEN
  if (!writeToken) throw new Error("Set PRISMIC_WRITE_TOKEN to a write token")
  const writeClient = createWriteClient(repositoryName, { writeToken })
  try {
    await writeClient.migrate(migration, {
      reporter: (event) => {
        if (event.type === "documents:creating") {
          console.log(
            `  ${event.data.current}/${event.data.total} ${event.data.document.title}`
          )
        }
      },
    })
  } catch (error) {
    console.error(
      "\nFailed partway. Delete the pages it created from the migration release in Prismic before running this again."
    )
    throw error
  }
  console.log(
    "\nDone. Review the migration release in Prismic, then publish it."
  )
}
