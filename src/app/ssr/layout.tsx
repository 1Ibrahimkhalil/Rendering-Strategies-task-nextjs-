import PostsSkelaton from "@/components/PostsSkelaton";
import { Metadata } from "next";
import { ReactNode, Suspense } from "react";
export const metadata: Metadata = {
  title: "SSR Pages ",
  description:
    "This section demonstrates Server-Side Rendering (SSR) in Next.js by fetching posts on every request using a public API.",
};

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <section className="flex flex-col items-center space-y-8">
      <h2 className="text-3xl">Server-Side Rendering (SSR) </h2>
      <Suspense fallback={<PostsSkelaton />}>{children}</Suspense>
    </section>
  );
};

export default layout;
