import { useEffect, useRef } from "react"
import WaveSurfer from "wavesurfer.js"
import { usePlayer } from "../../context/PlayerContext"

export default function AudioPlayer() {
  const { currentTrack, isPlaying, pauseTrack, playTrack } = usePlayer()

  const waveformRef = useRef(null)
  const waveSurfer = useRef(null)

  // 🎵 Create WaveSurfer when track changes
  useEffect(() => {
    if (!currentTrack?.audio_url) return

    // Destroy previous instance
    if (waveSurfer.current) {
      waveSurfer.current.destroy()
    }

    waveSurfer.current = WaveSurfer.create({
      container: waveformRef.current,
      waveColor: "#444",
      progressColor: "#22c55e", // green
      cursorColor: "#22c55e",
      height : 80,
      barWidth : 2,
      barGap: 1,
      responsive: true,
      normalize: true,
    })

    // Load audio
    waveSurfer.current.load(currentTrack.audio_url)

    // Auto play when ready
    waveSurfer.current.on("ready", () => {
      if (isPlaying) waveSurfer.current.play()
    })

    // Click waveform = seek
    waveSurfer.current.on("interaction", () => {
      playTrack(currentTrack)
    })

    return () => waveSurfer.current?.destroy()
  }, [currentTrack])

  // ▶ Play / Pause sync
  useEffect(() => {
    if (!waveSurfer.current) return

    if (isPlaying) {
      waveSurfer.current.play()
    } else {
      waveSurfer.current.pause()
    }
  }, [isPlaying])

  if (!currentTrack) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-zinc-900 border-t border-zinc-800 p-3">
      <div className="flex items-center gap-4">
        {/* Track info */}
        <div className="w-56 text-white">
          <p className="font-semibold text-sm truncate">{currentTrack.title}</p>
          <p className="text-xs text-gray-400 truncate">
            {currentTrack.artist}
          </p>
        </div>

        {/* Waveform */}
        <div ref={waveformRef} className="flex-1" />

        {/* Controls */}
        <button
          onClick={() =>
            isPlaying ? pauseTrack() : playTrack(currentTrack)
          }
          className="bg-green-500 text-black px-4 py-2 rounded"
        >
          {isPlaying ? "Pause" : "Play"}
        </button>
      </div>
    </div>
  )
}
