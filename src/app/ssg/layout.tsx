
import { Metadata } from "next";
import { ReactNode } from "react";
export const metadata: Metadata = {
  title: "SSG Pages ",
  description:
  "This page demonstrates Static Site Generation (SSG) in Next.js, where pages are pre-rendered at build time for fast performance, high SEO scores, and content that rarely changes."

};

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <section className="flex flex-col items-center space-y-8">
      <h2 className="text-3xl">Incremental Static Regeneration (SSG) </h2>
{children}
    </section>
  );
};

export default layout;
