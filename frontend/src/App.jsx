import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { useAuth } from "./context/AuthContext"

import Login from "./pages/Login"
import Register from "./pages/Register"
import Home from "./pages/Home"
import Podcasts from "./pages/Podcasts"
import Playlists from "./pages/Playlists"
import PlaylistDetail from "./pages/PlaylistDetail"
import RecentlyPlayed from "./pages/RecentlyPlayed"
import AdminUpload from "./pages/AdminUpload"
import Search from "./pages/Search"

import AudioPlayer from "./components/Player/AudioPlayer"
import Navbar from "./components/Navbar"

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth()

  if (loading) {
    return <p className="text-white text-center mt-10">Loading...</p>
  }

  return user ? children : <Navigate to="/login" />
}

function App() {
  return (
    <BrowserRouter>
      {/* Show Navbar ONLY when logged in */}
      <AuthLayout />

      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/podcasts"
          element={
            <ProtectedRoute>
              <Podcasts />
            </ProtectedRoute>
          }
        />

        <Route
          path="/playlists"
          element={
            <ProtectedRoute>
              <Playlists />
            </ProtectedRoute>
          }
        />

        <Route
          path="/playlists/:id"
          element={
            <ProtectedRoute>
              <PlaylistDetail />
            </ProtectedRoute>
          }
        />

        <Route
          path="/recent"
          element={
            <ProtectedRoute>
              <RecentlyPlayed />
            </ProtectedRoute>
          }
        />

        <Route
          path="/search"
          element={
            <ProtectedRoute>
              <Search />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminUpload />
            </ProtectedRoute>
          }
        />
      </Routes>

      {/* Global Audio Player */}
      <AudioPlayer />
    </BrowserRouter>
  )
}

/* Navbar wrapper */
const AuthLayout = () => {
  const { user } = useAuth()
  return user ? <Navbar /> : null
}

export default App
