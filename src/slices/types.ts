import type { Content } from "@prismicio/client"
import type { SliceComponentProps } from "@prismicio/react"

type DocumentWithSlices = Extract<
  Content.AllDocumentTypes,
  { data: { body: unknown } }
>

export type LegacySlice = DocumentWithSlices["data"]["body"][number]

export type LegacySliceProps<Type extends LegacySlice["slice_type"]> =
  SliceComponentProps<Extract<LegacySlice, { slice_type: Type }>>
