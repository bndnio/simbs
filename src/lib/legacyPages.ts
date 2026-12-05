import type { Content } from "@prismicio/client"

// Pages that used to be their own content types. scripts/migrate-pages.ts
// turns each into a `page` document; until then the site renders them from
// the old documents through the same conversion.
export const legacyPages = [
  { uid: "about", type: "about_page", metaTitle: "About" },
  { uid: "advocacy", type: "advocacy_page", metaTitle: "Advocacy" },
  { uid: "events", type: "events_page", metaTitle: "Events" },
  { uid: "membership", type: "membership_page", metaTitle: "Membership" },
  { uid: "trails", type: "trails_page", metaTitle: "Trails" },
  { uid: "news", type: "blog_home", metaTitle: "News" },
] as const

export type LegacyPage = (typeof legacyPages)[number]
export type LegacyPageDocument = Extract<
  Content.AllDocumentTypes,
  { type: LegacyPage["type"] }
>
type PageSlice = Content.PageDocumentDataSlicesSlice

const pageSliceTypes = new Set<string>([
  "text",
  "text_with_embed",
  "image_with_caption",
  "media",
  "call_to_action",
  "pull_quote",
  "team",
  "info_panel",
  "cta_cards",
  "post_list",
])

const allPostsWithCategoryFilter = {
  slice_type: "post_list",
  slice_label: null,
  variation: "default",
  version: "initial",
  id: "post_list$news",
  primary: { heading: [], limit: null, show_category_filter: true },
  items: [],
} satisfies Content.PostListSlice

function toPageSlice(slice: { slice_type: string; primary: object }) {
  if (!pageSliceTypes.has(slice.slice_type)) {
    throw new Error(`The page type has no "${slice.slice_type}" slice`)
  }
  const { primary } = slice
  // The membership page's copy of this slice spelled its caption "iamge_caption"
  const fixedPrimary =
    "iamge_caption" in primary
      ? (({ iamge_caption, ...rest }) => ({
          ...rest,
          image_caption: iamge_caption,
        }))(primary)
      : primary
  return {
    ...slice,
    primary: fixedPrimary,
    variation: "default",
    version: "initial",
  } as unknown as PageSlice
}

export function toPageData(
  document: LegacyPageDocument,
  metaTitle: string
): Content.PageDocumentData {
  const { title, subtitle, image } = document.data
  const shared = {
    title,
    subtitle,
    image,
    meta_title: metaTitle,
    meta_description: null,
    meta_image: {},
  }

  if (document.type === "blog_home") {
    return { ...shared, description: [], slices: [allPostsWithCategoryFilter] }
  }

  return {
    ...shared,
    description: document.data.description,
    slices: document.data.body.map(
      toPageSlice
    ) as Content.PageDocumentData["slices"],
  }
}
