import jwt from "jsonwebtoken"

export const login = async (req, res) => {
  const { user } = req.body // Supabase user or DB user

  const token = jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role || "user"
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  )

  res.json({ token, user })
}
