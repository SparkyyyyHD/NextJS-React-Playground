import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background with gradient and decorative quote marks */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-indigo-900/20">
        {/* Decorative large quote marks */}
        <div className="absolute top-20 left-10 text-[200px] font-serif text-purple-200/30 dark:text-purple-500/10 select-none pointer-events-none">
          "
        </div>
        <div className="absolute bottom-20 right-10 text-[200px] font-serif text-purple-200/30 dark:text-purple-500/10 select-none pointer-events-none">
          "
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
        <main className="text-center max-w-4xl mx-auto">
          {/* Title */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
            Quote Explorer
          </h1>

          {/* Description */}
          <p className="text-xl sm:text-2xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto">
            Discover inspiring quotes from great minds throughout history. 
            Explore wisdom, motivation, and profound thoughts from various categories.
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12 max-w-3xl mx-auto">
            <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-lg p-6 shadow-lg">
              <div className="text-3xl mb-3">✨</div>
              <h3 className="font-semibold text-lg mb-2 text-gray-800 dark:text-gray-200">Random Quotes</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Get inspired by random wisdom</p>
            </div>
            <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-lg p-6 shadow-lg">
              <div className="text-3xl mb-3">📚</div>
              <h3 className="font-semibold text-lg mb-2 text-gray-800 dark:text-gray-200">Categories</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Browse quotes by topic</p>
            </div>
            <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-lg p-6 shadow-lg">
              <div className="text-3xl mb-3">💡</div>
              <h3 className="font-semibold text-lg mb-2 text-gray-800 dark:text-gray-200">Daily Wisdom</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Fresh quotes every visit</p>
            </div>
          </div>

          {/* CTA Button */}
          <Link
            href="/quotes"
            className="inline-block px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200"
          >
            Try It Out →
          </Link>
        </main>
      </div>
    </div>
  );
}
