import { usePlayer } from "../context/PlayerContext";

export default function MusicCard({ track }) {
  const { playTrack } = usePlayer();

  return (
    <div className="bg-zinc-800 rounded p-3">
      <img src={track.cover_image} className="rounded mb-2" />
      <h3 className="text-white">{track.title}</h3>
      <p className="text-gray-400 text-sm">{track.artist}</p>

      <button
        onClick={() => playTrack(track)}
        className="mt-2 bg-green-500 text-black px-3 py-1 rounded"
      >
        ▶ Play
      </button>
    </div>
  );
}
