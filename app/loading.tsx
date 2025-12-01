export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900">
      <div className="text-center">
        <div className="inline-flex items-center space-x-4 mb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-green-600 rounded-full flex items-center justify-center animate-pulse">
            <span className="text-2xl">🔐</span>
          </div>
          <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-purple-600 rounded-full flex items-center justify-center animate-pulse animation-delay-200">
            <span className="text-2xl">💻</span>
          </div>
        </div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Loading Portfolio...
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Preparing secure content
        </p>
      </div>
    </div>
  );
}