import { useEffect, useState } from "react"
import IntroAnimation from "./components/IntroAnimation"
import AppleMusic from "./components/AppleMusic"
import StreakTracker from "./components/StreakTracker"
import Diagnosis from "./components/Diagnosis"
import WaterReminder from "./components/WaterReminder"
import FloatingEmojis from "./components/FloatingEmojis"
import Timer from "./components/Timer"
function App() {
  const [showIntro, setShowIntro] = useState(true)
  useEffect(() => {
  const timer = setTimeout(() => {
    setShowIntro(false)
  }, 5000)

  return () => clearTimeout(timer)
}, [])
if (showIntro) {
  return <IntroAnimation />
}
  const quotes = [
    "AIR 1 won’t come from Instagram reels 😭",
    "Future doctor loading... 🩺",
    "Even toppers cry during organic chemistry 💀",
    "One more chapter. You got this 🌸",
  ]

  const randomQuote =
    quotes[Math.floor(Math.random() * quotes.length)]

  const handlePanic = () => {
    alert("Relax future doctor 😭 Drink water and continue studying.")
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-pink-100 to-purple-100 flex items-center justify-center p-6 relative overflow-hidden">
      <FloatingEmojis />
      <div className="bg-white/80 backdrop-blur-lg shadow-2xl rounded-3xl p-8 max-w-md w-full text-center border border-white/40 relative z-10">

        <h1 className="text-4xl font-bold text-pink-600 mb-4">
          NEET Survival Kit 💀
        </h1>

        <p className="text-gray-600 mb-6">
          Your emotional support website for NEET prep 🩺
        </p>

        <div className="bg-pink-50 rounded-2xl p-4 mb-6">
          <p className="text-lg font-medium text-pink-700">
            {randomQuote}
          </p>
        </div>

        <button
          onClick={handlePanic}
          className="bg-pink-500 hover:bg-pink-600 transition-all text-white px-6 py-3 rounded-2xl text-lg font-semibold shadow-lg"
        >
          I’m cooked 💀
        </button>
<Timer />
<WaterReminder />
<Diagnosis />
<StreakTracker />
<AppleMusic />
      </div>
    </div>
  )
}

export default App