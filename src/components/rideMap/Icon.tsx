export default function Icon({ path }: { path: string }) {
  return (
    <svg className="ride-map-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={path} />
    </svg>
  )
}
