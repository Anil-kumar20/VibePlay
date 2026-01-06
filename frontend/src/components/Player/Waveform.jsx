import WaveSurfer from "wavesurfer.js"
import { useEffect, useRef } from "react"

export default function Waveform({ url }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!url) return

    const wave = WaveSurfer.create({
      container: ref.current,
      waveColor: "#555",
      progressColor: "#22c55e",
      height : 60,
    })

    wave.load(url)

    return () => wave.destroy()
  }, [url])

  return <div ref={ref} />
}
