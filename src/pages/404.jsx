import React from "react"
import { withPrismicUnpublishedPreview } from "gatsby-plugin-prismic-previews"
import Layout from "../components/layouts"

const NotFoundPage = () => (
  <Layout title="404">
    <div className="not-found">
      <h1>404</h1>
      <h2>Document not found</h2>
      <p>
        <a href="/">Return to homepage</a>
      </p>
    </div>
  </Layout>
)

// If an unpublished document is previewed, the template from
// `componentResolver` in src/utils/prismicPreviews.js is rendered instead.
export default withPrismicUnpublishedPreview(NotFoundPage)
