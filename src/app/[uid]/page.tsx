import { notFound } from "next/navigation"
import { asText, type Content } from "@prismicio/client"
import { SliceZone } from "@prismicio/react"
import { getAllPages, getPage, getSingleton } from "@/lib/content"
import { imageUrl } from "@/lib/images"
import { legacyPages, toPageData } from "@/lib/legacyPages"
import { pageMetadata } from "@/lib/metadata"
import { components } from "@/slices"
import Banner from "@/components/Banner"
import RichText from "@/components/RichText"

type Params = { params: Promise<{ uid: string }> }

async function findPageData(
  uid: string
): Promise<Content.PageDocumentData | null> {
  const page = await getPage(uid)
  if (page) return page.data

  const legacy = legacyPages.find((legacyPage) => legacyPage.uid === uid)
  if (!legacy) return null
  return toPageData(await getSingleton(legacy.type), legacy.metaTitle)
}

export async function generateStaticParams() {
  const pages = await getAllPages()
  const uids = new Set([
    ...pages.map((page) => page.uid),
    ...legacyPages.map((page) => page.uid),
  ])
  return [...uids].map((uid) => ({ uid }))
}

export async function generateMetadata({ params }: Params) {
  const { uid } = await params
  const data = await findPageData(uid)
  if (!data) return {}
  return pageMetadata({
    path: `/${uid}`,
    title: data.meta_title || asText(data.title),
    description: data.meta_description,
    image: imageUrl(data.meta_image),
  })
}

export default async function Page({ params }: Params) {
  const { uid } = await params
  const data = await findPageData(uid)
  if (!data) notFound()

  return (
    <main>
      <div className="page-header">
        <Banner
          url={imageUrl(data.image)}
          title={asText(data.title)}
          subtitle={asText(data.subtitle)}
        />
        <div className="container">
          <RichText field={data.description} />
        </div>
      </div>
      <SliceZone slices={data.slices} components={components} />
    </main>
  )
}
