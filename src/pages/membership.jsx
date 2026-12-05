import React from "react"
import { asText } from "@prismicio/client"
import RichText from "../components/RichText"
import { withPrismicPreview } from "gatsby-plugin-prismic-previews"
import { graphql } from "gatsby"
import Banner from "../components/Banner"
import Layout from "../components/layouts"
import Slices from "../components/slices"
import MembershipGraph from "../components/MembershipGraph"

// Query for the Blog Home content in Prismic
export const query = graphql`
  {
    prismicMembershipPage {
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
          ... on PrismicMembershipPageDataBodyText {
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
          ... on PrismicMembershipPageDataBodyImageWithCaption {
            slice_type
            slice_label
            primary {
              image {
                url
                alt
              }
              image_caption {
                richText
              }
            }
          }
          ... on PrismicMembershipPageDataBodyMedia {
            slice_type
            slice_label
            primary {
              media_caption {
                richText
              }
              media_link {
                type
                embed_url
              }
              media_title {
                richText
              }
            }
          }
          ... on PrismicMembershipPageDataBodyCtaCards {
            slice_type
            slice_label
            primary {
              cta_cards_title {
                richText
              }
              cta_explainer_text {
                richText
              }
            }
            items {
              card_description {
                richText
              }
              cta_background {
                url
                alt
              }
              card_title {
                richText
              }
              cta_text {
                richText
              }
              cta_internal_link
              cta_link {
                link_type
                target
                url
              }
            }
          }
        }
      }
    }
  }
`

// Using the queried Membership Page document data, we render the top section
const MembershipHead = ({ page }) => {
  return (
    <div className="membership-header" data-wio-id={page.id}>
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

const MembershipHighlights = ({ highlights }) => {
  // TODO: Remove return null once approved by the board
  return null

  const ref = React.useRef(null)
  const [width, setWidth] = React.useState(0)
  const height = 400

  highlights = {
    membership: [
      // pessimistic: { year: 2016, num: 64 },
      // optimistic & family x2
      // { year: 2016, num: 73 },

      // pessimistic: { year: 2017, num: 85 },
      // optimistic: { year: 2017, num: 91 },
      // optimistic & family x2
      { year: 2017, num: 121 },

      // pessimistic: { year: 2018, num: 156 },
      // optimistic: { year: 2018, num: 171 },
      // optimistic & family x2
      { year: 2018, num: 229 },

      // pessimistic: { year: 2019, num: 245 },
      // optimistic: { year: 2019, num: 262 },
      // optimistic & family x2
      { year: 2019, num: 262 },

      // pessimistic: { year: 2020, num: 366 },
      // optimistic: { year: 2020, num: 404 },
      // optimistic & family x2
      { year: 2020, num: 539 },

      // optimistic: { year: 2021, num: 650 },
      // optimistic & family x2
      { year: 2021, num: 800 },
    ],
  }

  React.useEffect(() => {
    if (ref.current?.offsetWidth) setWidth(ref.current.offsetWidth)
  }, [ref.current])

  return (
    <div ref={ref} className="membership-highlights">
      <div className="text container">
        <h2>Membership Growth</h2>
      </div>
      <MembershipGraph
        membership={highlights.membership}
        height={height}
        width={width}
      />
      <p className="container">* Membership goal</p>
      <p className="container">
        ** Digitally recorded members, many were still on paper at this time
      </p>
    </div>
  )
}

export default withPrismicPreview(({ data }) => {
  // Define the Blog Home & Blog Post content returned from Prismic
  const doc = data.prismicMembershipPage
  if (!doc) return null

  return (
    <Layout title="Membership">
      <MembershipHead page={doc} />
      <Slices slices={doc.data.body} />
      <MembershipHighlights />
    </Layout>
  )
})
