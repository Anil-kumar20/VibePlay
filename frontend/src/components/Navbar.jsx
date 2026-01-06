import { NavLink, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

const linkClass =
  "px-4 py-2 rounded text-sm font-medium transition-all duration-200"

export default function Navbar() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  return (
    <nav className="sticky top-0 z-50 bg-zinc-900 border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <h1
          onClick={() => navigate("/")}
          className="text-white font-bold text-lg cursor-pointer transition hover:scale-105"
        >
          VibePlay 🎧
        </h1>

        {/* Links */}
        <div className="flex gap-2 items-center">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${linkClass} ${
                isActive
                  ? "bg-green-500 text-black"
                  : "text-gray-300 hover:bg-zinc-800"
              }`
            }
          >
            Music
          </NavLink>

          <NavLink
            to="/podcasts"
            className={({ isActive }) =>
              `${linkClass} ${
                isActive
                  ? "bg-green-500 text-black"
                  : "text-gray-300 hover:bg-zinc-800"
              }`
            }
          >
            Podcasts
          </NavLink>

          <NavLink
            to="/search"
            className={({ isActive }) =>
              `${linkClass} ${
                isActive
                  ? "bg-green-500 text-black"
                  : "text-gray-300 hover:bg-zinc-800"
              }`
            }
          >
            Search
          </NavLink>

          <NavLink
            to="/playlists"
            className={({ isActive }) =>
              `${linkClass} ${
                isActive
                  ? "bg-green-500 text-black"
                  : "text-gray-300 hover:bg-zinc-800"
              }`
            }
          >
            Playlists
          </NavLink>

          <NavLink
            to="/recent"
            className={({ isActive }) =>
              `${linkClass} ${
                isActive
                  ? "bg-green-500 text-black"
                  : "text-gray-300 hover:bg-zinc-800"
              }`
            }
          >
            Recent
          </NavLink>

          {/* Auth */}
          {user ? (
            <button
              onClick={logout}
              className="ml-3 px-3 py-2 text-sm rounded bg-red-500 text-black hover:scale-105 transition"
            >
              Logout
            </button>
          ) : (
            <NavLink
              to="/login"
              className="ml-3 px-3 py-2 text-sm rounded bg-green-500 text-black"
            >
              Login
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  )
}
