import React from "react"
import { asText } from "@prismicio/client"
import RichText from "../components/RichText"
import { withPrismicPreview } from "gatsby-plugin-prismic-previews"
import { graphql } from "gatsby"
import Banner from "../components/Banner"
import Layout from "../components/layouts"
import Slices from "../components/slices"

// Query for the Blog Home content in Prismic
export const query = graphql`
  {
    prismicEventsPage {
      _previewable
      id
      data {
        title {
          richText
        }
        subtitle {
          richText
        }
        image {
          url
          alt
        }
        description {
          richText
        }
        body {
          ... on PrismicEventsPageDataBodyText {
            slice_type
            slice_label
            primary {
              anchor
              text {
                richText
              }
              title {
                richText
              }
            }
          }
          ... on PrismicEventsPageDataBodyTextWithEmbed {
            slice_type
            slice_label
            primary {
              anchor
              text {
                richText
              }
              title {
                richText
              }
              raw_embed {
                richText
              }
            }
          }
        }
      }
    }
  }
`

// Using the queried Events Page document data, we render the top section
const EventsHead = ({ page }) => {
  return (
    <div className="events-header" data-wio-id={page.id}>
      <Banner
        url={page.data.image?.url}
        title={page.data.title && asText(page.data.title.richText)}
        subtitle={page.data.subtitle && asText(page.data.subtitle.richText)}
      />

      {page.data.description && (
        <div className="container">
          <RichText field={page.data.description.richText} />
        </div>
      )}
    </div>
  )
}

export default withPrismicPreview(({ data }) => {
  // Define the Blog Home & Blog Post content returned from Prismic
  const doc = data.prismicEventsPage
  if (!doc) return null

  return (
    <Layout title="Events">
      <EventsHead page={doc} />
      <Slices slices={doc.data.body} />
    </Layout>
  )
})
