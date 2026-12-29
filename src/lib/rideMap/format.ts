export function formatMinutes(minutes: number) {
  const rounded =
    minutes < 60 ? Math.round(minutes) : Math.round(minutes / 5) * 5
  const hours = Math.floor(rounded / 60)
  const rest = rounded % 60
  if (!hours) return `${rest} min`
  return rest ? `${hours} h ${rest}` : `${hours} h`
}

export function formatKm(km: number) {
  if (km < 1) return `${Math.round(km * 100) * 10} m`
  return `${km.toFixed(km < 10 ? 1 : 0)} km`
}
