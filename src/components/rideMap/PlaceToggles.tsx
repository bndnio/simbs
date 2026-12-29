import { placeCategories, placeIcons, placeNames } from "@/lib/rideMap/icons"
import type { PlaceCategory } from "@/lib/rideMap/types"
import Icon from "./Icon"

export default function PlaceToggles({
  shown,
  onChange,
}: {
  shown: PlaceCategory[]
  onChange: (shown: PlaceCategory[]) => void
}) {
  const toggle = (category: PlaceCategory) =>
    onChange(
      shown.includes(category)
        ? shown.filter((other) => other !== category)
        : [...shown, category]
    )

  return (
    <div className="hang-tags" role="group" aria-label="Show on the map">
      {placeCategories.map((category) => (
        <button
          type="button"
          key={category}
          aria-pressed={shown.includes(category)}
          onClick={() => toggle(category)}
        >
          <Icon path={placeIcons[category]} />
          {placeNames[category]}
        </button>
      ))}
    </div>
  )
}
