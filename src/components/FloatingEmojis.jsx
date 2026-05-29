import { motion } from "framer-motion"

function FloatingEmojis() {
  const emojis = ["🩺", "💊", "🧠", "📚", "☕", "🌸"]

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {emojis.map((emoji, index) => (
        <motion.div
          key={index}
          initial={{
            y: "100vh",
            x: Math.random() * window.innerWidth,
          }}
          animate={{
            y: "-10vh",
          }}
          transition={{
            duration: 10 + Math.random() * 10,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
          className="absolute text-3xl opacity-30"
        >
          {emoji}
        </motion.div>
      ))}
    </div>
  )
}

export default FloatingEmojis