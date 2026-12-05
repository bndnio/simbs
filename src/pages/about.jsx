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
    prismicAboutPage {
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
          ... on PrismicAboutPageDataBodyText {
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
          ... on PrismicAboutPageDataBodyTeam {
            slice_type
            slice_label
            primary {
              team_section {
                richText
              }
            }
            items {
              position {
                richText
              }
              portrait {
                url
                alt
              }
              first_and_lastname {
                richText
              }
              description {
                richText
              }
              email
            }
          }
          ... on PrismicAboutPageDataBodyInfoPanel {
            slice_type
            slice_label
            primary {
              info_title {
                richText
              }
            }
            items {
              info_description {
                richText
              }
              info_image {
                url
                alt
              }
              info_slogan {
                richText
              }
            }
          }
        }
      }
    }
  }
`

// Using the queried About Page document data, we render the top section
const AboutHead = ({ page }) => {
  return (
    <div className="about-header" data-wio-id={page.id}>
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
  const doc = data.prismicAboutPage
  if (!doc) return null

  return (
    <Layout title="About">
      <AboutHead page={doc} />
      <Slices slices={doc.data.body} />
    </Layout>
  )
})
