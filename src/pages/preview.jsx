import React, { useEffect } from "react"
import { navigate } from "gatsby"
import { withPrismicPreviewResolver } from "gatsby-plugin-prismic-previews"
import Layout from "../components/layouts"

// Prismic redirects editors here when they click "Preview". The resolver
// fetches the preview session and navigates to the previewed document's page.
const PreviewPage = ({ isPrismicPreview }) => {
  // Without a preview session there is nothing to resolve, so go home
  useEffect(() => {
    if (isPrismicPreview === false) navigate("/")
  }, [isPrismicPreview])

  return (
    <Layout>
      <p>Loading preview…</p>
    </Layout>
  )
}

export default withPrismicPreviewResolver(PreviewPage)
