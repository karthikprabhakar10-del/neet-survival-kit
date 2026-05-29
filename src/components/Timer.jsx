import { useEffect, useState } from "react"

function Timer() {
  const [seconds, setSeconds] = useState(1500)
  const [isActive, setIsActive] = useState(false)

  useEffect(() => {
    let interval = null

    if (isActive && seconds > 0) {
      interval = setInterval(() => {
        setSeconds(seconds - 1)
      }, 1000)
    }

    return () => clearInterval(interval)
  }, [isActive, seconds])

  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60

  const toggleTimer = () => {
    setIsActive(!isActive)
  }

  const resetTimer = () => {
    setSeconds(1500)
    setIsActive(false)
  }

  return (
    <div className="bg-pink-50 rounded-2xl p-6 shadow-lg mt-6">
      <h2 className="text-2xl font-bold text-pink-600 mb-4">
        Study Timer ⏱️
      </h2>

      <p className="text-4xl font-bold text-gray-700 mb-4">
        {minutes}:{remainingSeconds < 10 ? "0" : ""}
        {remainingSeconds}
      </p>

      <div className="flex justify-center gap-4">
        <button
          onClick={toggleTimer}
          className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-xl"
        >
          {isActive ? "Pause" : "Start"}
        </button>

        <button
          onClick={resetTimer}
          className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded-xl"
        >
          Reset
        </button>
      </div>
    </div>
  )
}

export default Timer