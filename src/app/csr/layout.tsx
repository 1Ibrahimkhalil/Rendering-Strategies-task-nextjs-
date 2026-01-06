
import { Metadata } from "next";
import { ReactNode } from "react";
export const metadata: Metadata = {
  title: "CSR Pages ",
description:
  "This page demonstrates Client-Side Rendering (CSR) in Next.js, where data is fetched in the browser after the page loads, enabling rich interactivity and dynamic user experiences."


};

const CsrLayout = ({ children }: { children: ReactNode }) => {
  return (
    <section className="flex flex-col items-center space-y-8">
      <h2 className="text-3xl">Client-Side Rendering (CSR) </h2>
      
      {children}
    </section>
  );
};

export default CsrLayout;
