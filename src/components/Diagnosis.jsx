function Diagnosis() {
  const diagnoses = [
    "Condition: Severe Physics Fear 😭",
    "Condition: Organic Chemistry Trauma 💀",
    "Condition: Advanced Procrastination Syndrome 📚",
    "Condition: AIR 1 Delusion 🌸",
    "Condition: Sleep Deprivation Detected ☕",
  ]

  const prescriptions = [
    "Prescription: 2 hours Biology + hydration 💧",
    "Prescription: Touch grass for 5 minutes 🌱",
    "Prescription: Stop opening Instagram every 8 mins 😭",
    "Prescription: Revise NCERT immediately 📖",
    "Prescription: One coffee and continue soldier ☕",
  ]

  const generateDiagnosis = () => {
    const randomDiagnosis =
      diagnoses[Math.floor(Math.random() * diagnoses.length)]

    const randomPrescription =
      prescriptions[Math.floor(Math.random() * prescriptions.length)]

    alert(`${randomDiagnosis}\n\n${randomPrescription}`)
  }

  return (
    <div className="bg-purple-50 rounded-2xl p-5 shadow-lg mt-6">
      <h2 className="text-2xl font-bold text-purple-600 mb-3">
        NEET Diagnosis Machine 🩺
      </h2>

      <p className="text-gray-600 mb-4">
        Click below for your medical diagnosis 💀
      </p>

      <button
        onClick={generateDiagnosis}
        className="bg-purple-500 hover:bg-purple-600 text-white px-5 py-2 rounded-xl font-semibold transition-all"
      >
        Diagnose Me
      </button>
    </div>
  )
}

export default Diagnosis