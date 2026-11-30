// Public project values. Env vars override these when Vercel (or .env.local) sets them.
const publicProjectId = "ptfbqr0r"
const publicDataset = "production"

export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-11-30"

export const dataset = valueOr(process.env.NEXT_PUBLIC_SANITY_DATASET, publicDataset)

export const projectId = valueOr(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID, publicProjectId)

function valueOr(value: string | undefined, fallback: string) {
  const trimmed = value?.trim()
  return trimmed ? trimmed : fallback
}
