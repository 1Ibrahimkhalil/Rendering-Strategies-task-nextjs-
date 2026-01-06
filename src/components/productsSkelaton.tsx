export const ProductsSkeleton = () => {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="w-1/5 min-w-[200px] flex flex-col items-center bg-gray-700 rounded-2xl p-6 animate-pulse"
        >
          <div className="w-full h-60 bg-gray-600 mb-4 rounded-lg" />
          <div className="h-6 w-full bg-gray-600 rounded mb-2" />
          <div className="h-4 w-3/4 bg-gray-600 rounded" />
        </div>
      ))}
    </div>
  );
};
