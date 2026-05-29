function WaterReminder() {
  const remindWater = () => {
    alert("HYDRATE YOURSELF FUTURE DOCTOR 💧😭")
  }

  return (
    <div className="bg-blue-50 rounded-2xl p-5 shadow-lg mt-6">
      <h2 className="text-2xl font-bold text-blue-600 mb-3">
        Water Reminder 💧
      </h2>

      <p className="text-gray-600 mb-4">
        NEET rank won’t help if you become dehydrated 😭
      </p>

      <button
        onClick={remindWater}
        className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-xl font-semibold transition-all"
      >
        Drink Water
      </button>
    </div>
  )
}

export default WaterReminder