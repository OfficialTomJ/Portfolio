/** Shown when Instagram can't be reached or isn't connected. Read from the profile on 28 Dec 2026. */
const LAST_KNOWN = 16_200

/**
 * Instagram followers, refreshed at most once an hour.
 * Needs INSTAGRAM_ACCESS_TOKEN, a long-lived token that has to be renewed every 60 days.
 */
export async function followerCount(): Promise<number> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN
  if (!token) return LAST_KNOWN

  try {
    const query = new URLSearchParams({ fields: 'followers_count', access_token: token })
    const res = await fetch(`https://graph.instagram.com/me?${query}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4000),
    })
    const { followers_count: count } = await res.json()
    if (res.ok && Number.isInteger(count) && count > 0) return count
    console.error(`Instagram follower count unavailable (status ${res.status})`)
  } catch {
    console.error('Instagram follower count unavailable')
  }
  return LAST_KNOWN
}

/** 16200 becomes "16.2K". */
export const compact = (count: number) =>
  new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(count)
