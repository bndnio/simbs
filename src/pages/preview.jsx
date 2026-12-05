import React from "react"
import { withPrismicPreviewResolver } from "gatsby-plugin-prismic-previews"
import Layout from "../components/layouts"

// Prismic redirects editors here when they click "Preview". The resolver
// fetches the preview session and navigates to the previewed document's page.
const PreviewPage = () => (
  <Layout>
    <p>Loading preview…</p>
  </Layout>
)

export default withPrismicPreviewResolver(PreviewPage)
