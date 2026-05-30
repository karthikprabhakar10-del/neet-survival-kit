function AppleMusic() {
  return (
    <div className="bg-white/70 rounded-2xl p-5 shadow-lg mt-6">
      <h2 className="text-2xl font-bold text-pink-600 mb-4">
        Study Playlist 🎵
      </h2>

      <iframe
        allow="autoplay *; encrypted-media *;"
        frameBorder="0"
        height="450"
        style={{
          width: "100%",
          borderRadius: "16px",
        }}
        sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation-by-user-activation"
        src="https://embed.music.apple.com/in/playlist/arijit-singh-love-songs/pl.591339c7f35a4414b1ab45f637fb0624?ls"
      ></iframe>
    </div>
  )
}

export default AppleMusic