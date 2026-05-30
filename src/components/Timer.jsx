import { useEffect, useState } from "react"

function Timer() {
  const [seconds, setSeconds] = useState(1500)
  const [isActive, setIsActive] = useState(false)
  const timerMessages = [
  "Sweeney 😭 go drink water immediately 💧",
  "Break time future doctor 🌸",
  "Okay Sweeney, enough studying. Touch grass 🌱",
  "Your brain deserves 5 mins recovery ☕",
  "NEET can wait 5 mins 😭",
  "Proud of you Sweeney 🩺",
  "Tiny break. Then AIR 1 mode again 💀",
]
useEffect(() => {
  let interval = null

  if (isActive && seconds > 0) {
    interval = setInterval(() => {
      setSeconds((prev) => prev - 1)
    }, 1000)
  }

  if (seconds === 0) {
    const randomMessage =
      timerMessages[
        Math.floor(Math.random() * timerMessages.length)
      ]

    alert(randomMessage)

    setIsActive(false)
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
  const setStudyTimer = () => {
  setSeconds(1500)
  setIsActive(false)
}

const setShortBreak = () => {
  setSeconds(300)
  setIsActive(false)
}

const setLongBreak = () => {
  setSeconds(600)
  setIsActive(false)
}
  return (
    <div className="bg-pink-50 rounded-2xl p-6 shadow-lg mt-6">
      <h2 className="text-2xl font-bold text-pink-600 mb-4">
        Study Timer ⏱️
      </h2>
    <div className="flex justify-center gap-2 mb-4 flex-wrap">
  <button
    onClick={setStudyTimer}
    className="bg-pink-200 px-3 py-2 rounded-xl"
  >
    Study 📚
  </button>

  <button
    onClick={setShortBreak}
    className="bg-blue-200 px-3 py-2 rounded-xl"
  >
    5 Min Break ☕
  </button>

  <button
    onClick={setLongBreak}
    className="bg-purple-200 px-3 py-2 rounded-xl"
  >
    10 Min Break 🌸
  </button>
</div>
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