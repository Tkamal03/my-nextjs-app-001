"use client"; // Error components must be Client Components

interface ErrorProps {
  error: Error;
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-red-50">
      <div className="bg-white p-8 rounded-xl shadow-md text-center max-w-md">
        <p className="text-6xl mb-4">❌</p>
        <h2 className="text-2xl font-bold text-red-700 mb-2">
          Something Went Wrong!
        </h2>
        <p className="text-gray-600 mb-6">
          {error.message || "An unexpected error occurred"}
        </p>
        <button
          onClick={reset}
          className="px-6 py-3 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700"
        >
          Try Again 🔄
        </button>
      </div>
    </div>
  );
}
