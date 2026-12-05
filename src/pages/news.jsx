import React from "react"
import { asText } from "@prismicio/client"
import { withPrismicPreview } from "gatsby-plugin-prismic-previews"
import { graphql } from "gatsby"
import { useLocation } from "@gatsbyjs/reach-router"
import queryString from "query-string"
import Layout from "../components/layouts"
import Banner from "../components/Banner"
import Posts from "../components/Posts"
import Categories from "../components/Categories"
import toArray from "../utils/toArray"

// Query for the News Home content in Prismic
export const query = graphql`
  {
    prismicBlogHome {
      _previewable
      id
      type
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
      }
    }
    allPrismicPost(sort: { data: { date: DESC } }) {
      nodes {
        _previewable
        id
        uid
        type
        data {
          title {
            richText
          }
          author {
            document {
              ... on PrismicAuthor {
                data {
                  first_name
                  last_name
                }
              }
            }
          }
          date
          banner {
            url(imgixParams: { ar: "16:9", fit: "crop" })
            alt
          }
          categories {
            category {
              document {
                ... on PrismicBlogPostCategory {
                  uid
                  data {
                    name
                  }
                }
              }
            }
          }
          body {
            ... on PrismicPostDataBodyText {
              slice_type
              primary {
                anchor
                title {
                  richText
                }
                text {
                  richText
                }
              }
            }
          }
        }
      }
    }
    allPrismicBlogPostCategory {
      nodes {
        uid
        data {
          name
          description {
            richText
          }
        }
      }
    }
  }
`

function postHasCategories(post, categories) {
  // If categories are falsey allow all posts
  if (!categories) return true
  if (categories.length == 0) return true

  // If post doesn't have category, disallow
  if (!post.data.categories) return false

  const postCategoryUids = post.data.categories.map(
    (c) => c?.category?.document?.uid
  )

  for (let postCategory of postCategoryUids) {
    if (categories.includes(postCategory)) return true
  }
  return false
}

// Using the queried News Home document data, we render the top section
const NewsHead = ({ page, categories }) => {
  return (
    <div className="news-header" data-wio-id={page.id}>
      <Banner
        url={page.data.image?.url}
        title={page.data.title && asText(page.data.title.richText)}
        subtitle={page.data.subtitle && asText(page.data.subtitle.richText)}
      />

      <div className="container">
        <Categories categories={categories} displayAll enableToggle />
      </div>
    </div>
  )
}

export default withPrismicPreview(({ data }) => {
  // Get router location hook
  const location = useLocation()

  // Get list of query param values from 'category' query params
  const getCategoryQueryParams = () => {
    // Build category query param list from url
    const queryParams = queryString.parse(location.search)
    const queryCategories = toArray(queryParams.category)

    return queryCategories
  }

  // Define the News Home & News Post content returned from Prismic
  const doc = data.prismicBlogHome
  if (!doc) return null

  const posts = data.allPrismicPost.nodes
  const categories = data.allPrismicBlogPostCategory.nodes

  const filteredPosts = posts.filter((post) =>
    postHasCategories(post, getCategoryQueryParams())
  )

  return (
    <Layout title="News">
      <NewsHead page={doc} categories={categories} />
      <Posts posts={filteredPosts} />
    </Layout>
  )
})
