import { Fragment } from "react"
import { cacheLife } from "next/cache"
import {
  asLinkAttrs,
  type Content,
  type RichTextField,
} from "@prismicio/client"
import { imageUrl } from "@/lib/images"
import RichText from "../RichText"
import FacebookLogo from "@/images/facebook-logo.svg"
import InstagramLogo from "@/images/instagram-logo.svg"
import YoutubeLogo from "@/images/youtube-logo.svg"

type Sponsor = Content.SponsorsDocumentData["sponsor"][number]

const TIERS = ["Double Black Diamond", "Black Diamond", "Blue Square"]

function SponsorLogo({ sponsor }: { sponsor: Sponsor }) {
  const { href, target } = asLinkAttrs(sponsor.link)

  return (
    <a href={href} rel="noopener" target={target}>
      <img
        src={imageUrl(sponsor.logo, { height: 100 }) ?? undefined}
        alt={sponsor.logo.alt ?? undefined}
        className="sponsor"
      />
    </a>
  )
}

function SponsorTiers({ sponsors }: { sponsors: Sponsor[] }) {
  return TIERS.map((tier) => (
    <Fragment key={tier}>
      <h5 className="sponsors-row-title">{tier} Sponsors</h5>
      <div className="sponsors-row">
        {sponsors
          .filter((sponsor) => sponsor.tier === tier)
          .map((sponsor, i) => (
            <SponsorLogo sponsor={sponsor} key={i} />
          ))}
      </div>
    </Fragment>
  ))
}

async function CurrentYear() {
  "use cache"
  cacheLife("days")
  return new Date().getFullYear()
}

export default function Footer({
  sponsors,
  acknowledgement,
}: {
  sponsors: Sponsor[]
  acknowledgement: RichTextField
}) {
  return (
    <footer>
      <div className="container">
        <div className="acknowledge-text">
          <RichText field={acknowledgement} />
        </div>
        <SponsorTiers sponsors={sponsors} />
        <ul className="socials-row">
          <li className="social-item">
            <a href="https://www.facebook.com/southislandmtb" title="Facebook">
              <FacebookLogo />
            </a>
          </li>
          <li className="social-item">
            <a href="https://www.instagram.com/southislandmountainbikesociety">
              <InstagramLogo />
            </a>
          </li>
          <li className="social-item">
            <a
              href="https://www.youtube.com/channel/UCxGs25cRWX2hlSaqcCkE2KQ"
              title="Youtube"
            >
              <YoutubeLogo />
            </a>
          </li>
        </ul>
        <p>
          ©<CurrentYear /> South Island Mountain Bike Society | Made with 🖤 by{" "}
          <a
            href="https://github.com/bndnio"
            target="_blank"
            rel="noopener noreferrer"
          >
            Brendon
          </a>
        </p>
      </div>
    </footer>
  )
}
