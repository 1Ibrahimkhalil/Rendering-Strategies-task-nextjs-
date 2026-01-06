
import { Metadata } from "next";
import { ReactNode } from "react";
export const metadata: Metadata = {
  title: "ISR Pages ",
  description:
  "This page demonstrates Incremental Static Regeneration (ISR) in Next.js, combining the speed of static pages with the ability to revalidate and update content automatically after deployment."

};

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <section className="flex flex-col items-center space-y-8">
      <h2 className="text-3xl">Incremental Static Regeneration (ISR) </h2>
{children}
    </section>
  );
};

export default layout;
