import type { ReactNode } from "react"

type Option<Value> = { value: Value; label: ReactNode }

export default function Choice<Value extends string | number>({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string
  name: string
  options: Option<Value>[]
  value: Value
  onChange: (value: Value) => void
}) {
  return (
    <fieldset className="ride-choice">
      <legend>{legend}</legend>
      <div className="ride-choice__options">
        {options.map((option) => (
          <label key={option.value}>
            <input
              type="radio"
              name={name}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
