const API_URL = "http://localhost:5000/api"

export const apiFetch = async (url, token, options = {}) => {
  const res = await fetch(`${API_URL}${url}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  })

  const data = await res.json()

  if (!res.ok) throw new Error(data.error || "API Error")
  return data
}
