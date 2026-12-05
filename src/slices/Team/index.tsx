import { asText, type Content } from "@prismicio/client"
import { imageUrl } from "@/lib/images"
import RichText from "@/components/RichText"
import type { SliceComponentProps } from "@prismicio/react"

type Member = Content.TeamSlice["items"][number]

function Portrait({ member }: { member: Member }) {
  const portrait = imageUrl(member.portrait)
  if (portrait)
    return <img className="team-member-portrait" src={portrait} alt="" />

  return (
    <div className="team-member-portrait">
      <i className="icon icon-4x icon-people"></i>
    </div>
  )
}

function TeamMember({ member }: { member: Member }) {
  return (
    <div className="team-member columns">
      <div className="column col-3 col-md-4 col-sm-12">
        <Portrait member={member} />
      </div>
      <div className="team-member-summary column col-9 col-md-8 col-sm-12">
        <div className="team-member-head">
          <h3>{asText(member.first_and_lastname)}</h3>
          <h4 className="team-member-position">{asText(member.position)}</h4>
          {member.email && (
            <a href={`mailto:${member.email}`} target="_blank">
              <span>{member.email}</span>
            </a>
          )}
        </div>
        <RichText field={member.description} />
      </div>
    </div>
  )
}

export default function Team({
  slice,
}: SliceComponentProps<Content.TeamSlice>) {
  const heading = asText(slice.primary.team_section)

  return (
    <section>
      <div className="team container column" id="team">
        {heading && <h2>{heading}</h2>}
        {slice.items.map((member, i) => (
          <TeamMember member={member} key={i} />
        ))}
      </div>
    </section>
  )
}
