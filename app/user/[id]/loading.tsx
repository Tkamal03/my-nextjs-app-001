export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-yellow-50">
      <div className="flex flex-col items-center gap-4">
        {/* Spinning circle */}
        <div className="w-16 h-16 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin">
        </div>
        <p className="text-xl font-semibold text-yellow-700">
          Loading user profile...
        </p>
        <p className="text-gray-500 text-sm">
          Please wait a moment
        </p>
      </div>
    </div>
  );
}
