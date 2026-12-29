import { asImageSrc, type ImageFieldImage } from "@prismicio/client"

type ImgixURLParams = NonNullable<Parameters<typeof asImageSrc>[1]>

const defaultParams: ImgixURLParams = {
  auto: ["compress", "format"],
  fit: "max",
  w: 2000,
  q: 50,
}

export function imageUrl(
  field: ImageFieldImage | null | undefined,
  params: ImgixURLParams = {}
) {
  return asImageSrc(field, { ...defaultParams, ...params })
}
