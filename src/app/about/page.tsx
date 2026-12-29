import StandardPage, { standardPageMetadata } from "@/components/StandardPage"

export const metadata = standardPageMetadata("about")

export default function AboutPage() {
  return <StandardPage slug="about" />
}
