
"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    
        <div className="min-h-screen flex flex-col items-center justify-center text-center space-y-4">
          <h1 className="text-3xl font-bold text-red-500">
            Something went wrong
          </h1>

          <p className="text-gray-400 max-w-md">
            {error.message || "Unexpected error occurred"}
          </p>

          <button
            onClick={reset}
            className="px-6 py-2 bg-white text-black rounded-lg"
          >
            Try again
          </button>
        </div>
    
  );
}
