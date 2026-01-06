const API_URL = "http://localhost:5000/api/recently-played"

export async function fetchRecentlyPlayed(accessToken) {
  const res = await fetch(API_URL, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })

  if (!res.ok) {
    throw new Error("Failed to fetch recently played")
  }

  return res.json()
}

export async function saveRecentlyPlayed(track, accessToken) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(track),
  })

  if (!res.ok) {
    throw new Error("Failed to save recently played")
  }

  return res.json()
}
