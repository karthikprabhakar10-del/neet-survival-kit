import { motion } from "framer-motion"

function IntroAnimation() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-pink-100 to-purple-100">

      <div className="flex items-center gap-20">

        <motion.div
          initial={{ x: -300 }}
          animate={{ x: 0 }}
          transition={{ duration: 2 }}
          className="text-6xl"
        >
          👦
        </motion.div>

        <motion.div
          initial={{ x: 300 }}
          animate={{ x: 0 }}
          transition={{ duration: 2 }}
          className="text-6xl"
        >
          👧
        </motion.div>

      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="text-5xl mt-6"
      >
        🤝
      </motion.div>

      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="mt-6 text-3xl font-bold text-pink-600"
      >
        Welcome sweenyyyyyyy 🌸
      </motion.h1>

    </div>
  )
}

export default IntroAnimation