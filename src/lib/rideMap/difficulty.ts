import type { Difficulty, RiderLevel } from "./types"

export const riderLevels: RiderLevel[] = ["green", "blue", "black", "double"]

export const difficultyNames: Record<Difficulty, string> = {
  green: "Easy",
  blue: "More difficult",
  black: "Very difficult",
  double: "Extremely difficult",
  unrated: "Unrated",
}

export const levelNames: Record<RiderLevel, string> = {
  green: "Green",
  blue: "Blue",
  black: "Black",
  double: "Double black",
}

const order: Difficulty[] = [...riderLevels, "unrated"]

export const byDifficulty = (a: Difficulty, b: Difficulty) =>
  order.indexOf(a) - order.indexOf(b)
