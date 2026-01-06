export const searchContent = async (query, token) => {
  const res = await fetch(
    `http://localhost:5000/api/search?q=${encodeURIComponent(query)}`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  )

  if (!res.ok) {
    throw new Error("Search failed")
  }

  return res.json()
}
