import { difficultyNames } from "@/lib/rideMap/difficulty"
import type { Difficulty } from "@/lib/rideMap/types"

const DIAMOND = "M12 1 23 12 12 23 1 12z"

const shapes: Record<Difficulty, string[]> = {
  green: ["M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z"],
  blue: ["M3 3h18v18H3z"],
  black: [DIAMOND],
  double: ["M7 4 14 12 7 20 0 12z", "M17 4 24 12 17 20 10 12z"],
  unrated: ["M3 10h18v4H3z"],
}

export default function DifficultyMark({
  difficulty,
}: {
  difficulty: Difficulty
}) {
  return (
    <svg
      className={`difficulty-mark difficulty-mark--${difficulty}`}
      viewBox="-1 -1 26 26"
      role="img"
      aria-label={difficultyNames[difficulty]}
    >
      {shapes[difficulty].map((shape) => (
        <path d={shape} key={shape} />
      ))}
    </svg>
  )
}
