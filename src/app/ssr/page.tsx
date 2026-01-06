interface IPost {
  id: number;
  title: string;
  body: string;
}

interface PostsResponse {
  posts: IPost[];
}
export const dynamic = "force-dynamic";
async function getPosts() {
  const res = await fetch("https://dummyjson.com/posts", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }
  const data: PostsResponse = await res.json();

  return data.posts;
}

const SsrRendering = async () => {
  const posts = await getPosts();
  return (
    <>
      {posts.map((post) => (
        <div key={post.id} className="w-1/2 h-auto p-6 space-y-2 bg-gray-900">
          <div className="flex gap-2 items-center">
            <div className="w-10 h-10 bg-white rounded-full"></div>
            <span>jone mark</span>
          </div>
          <article className="  space-y-2">
            <h2 className=" text-center">{post.title}</h2>
            <p>{post.body}</p>
          </article>
        </div>
      ))}
    </>
  );
};

export default SsrRendering;
