import { Link } from "react-router-dom"

export default function PodcastCard({ podcast }) {
  return (
    <Link to={`/podcasts/${podcast.id}`}>
      <div className="bg-zinc-800 p-4 rounded hover:bg-zinc-700">
        <img
          src={podcast.cover_image}
          className="rounded mb-2"
        />
        <h3 className="text-white font-semibold">
          {podcast.title}
        </h3>
      </div>
    </Link>
  )
}
