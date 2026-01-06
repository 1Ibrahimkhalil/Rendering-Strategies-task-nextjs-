

const PostsSkelaton = () => {
  return (
   <>
   {Array.from({ length: 5 }).map((_, i) => (
    <div
      key={i}
      className="w-1/2 h-56 p-6 bg-gray-700 rounded-md animate-pulse mb-4"
    >
      <div className="flex gap-2 items-center mb-4">
        <div className="w-10 h-10 bg-gray-400 rounded-full"></div>
        <div className="h-4 w-20 bg-gray-400 rounded"></div>
      </div>
      <div className="h-6 bg-gray-400 rounded mb-2"></div>
      <div className="space-y-2">
        <div className="h-4 bg-gray-400 rounded"></div>
        <div className="h-4 bg-gray-400 rounded w-5/6"></div>
        <div className="h-4 bg-gray-400 rounded w-3/4"></div>
      </div>
    </div>
  ))}
   </>
  )
}

export default PostsSkelaton