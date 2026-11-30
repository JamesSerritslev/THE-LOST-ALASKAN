import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url'

import { dataset, projectId } from '../env'

// https://www.sanity.io/docs/image-url
const builder = createImageUrlBuilder({ projectId, dataset })

export const urlFor = (source: SanityImageSource) => {
  return builder.image(source)
}

type ImageWithAsset = {
  asset?: {_ref?: string} | null
  hotspot?: {x?: number; y?: number} | null
}

export function imageUrl(source: ImageWithAsset | null | undefined, width = 1600) {
  if (!source?.asset?._ref) return null
  return urlFor(source).width(width).auto("format").url()
}

export function imagePosition(source: ImageWithAsset | null | undefined) {
  const hotspot = source?.hotspot
  if (hotspot?.x == null || hotspot.y == null) return undefined
  return `${hotspot.x * 100}% ${hotspot.y * 100}%`
}
