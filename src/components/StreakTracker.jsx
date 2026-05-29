import { useEffect, useState } from "react"

function StreakTracker() {
  const [streak, setStreak] = useState(() => {
    const savedStreak = localStorage.getItem("studyStreak")
    return savedStreak ? Number(savedStreak) : 0
  })

  useEffect(() => {
    localStorage.setItem("studyStreak", streak)
  }, [streak])

  const increaseStreak = () => {
    setStreak(streak + 1)
  }

  const resetStreak = () => {
    setStreak(0)
  }

  return (
    <div className="bg-orange-50 rounded-2xl p-5 shadow-lg mt-6">
      <h2 className="text-2xl font-bold text-orange-600 mb-3">
        Study Streak 🔥
      </h2>

      <p className="text-4xl font-bold text-gray-700 mb-4">
        {streak} Days
      </p>

      <div className="flex justify-center gap-3">
        <button
          onClick={increaseStreak}
          className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-xl font-semibold"
        >
          +1 Day
        </button>

        <button
          onClick={resetStreak}
          className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded-xl font-semibold"
        >
          Reset
        </button>
      </div>
    </div>
  )
}

export default StreakTracker