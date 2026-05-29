import { useRef, useState } from "react"
import musicFile from "../assets/lofi.mp3"

function MusicPlayer() {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const toggleMusic = () => {
    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play()
    }

    setIsPlaying(!isPlaying)
  }

  return (
    <div className="bg-green-50 rounded-2xl p-5 shadow-lg mt-6">
      <h2 className="text-2xl font-bold text-green-600 mb-3">
        Study Music 🎵
      </h2>

      <p className="text-gray-600 mb-4">
        Cozy lo-fi vibes for survival mode 🌧️
      </p>

      <button
        onClick={toggleMusic}
        className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-xl font-semibold"
      >
        {isPlaying ? "Pause Music" : "Play Music"}
      </button>

      <audio ref={audioRef} loop>
        <source src={musicFile} type="audio/mp3" />
      </audio>
    </div>
  )
}

export default MusicPlayer