import { createClient } from 'next-sanity'

import { apiVersion, dataset, projectId } from '../env'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true, // Set to false if statically generating pages, using ISR or tag-based revalidation
  // Required for Presentation overlays. Stega is only encoded while draft mode is on.
  stega: {
    studioUrl: "/studio",
  },
})
