// app/ssg/[id]/layout.tsx
import { ReactNode } from "react";
import { Metadata } from "next";

interface IProducts {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
}

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
      const { id } = await params;
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  const product: IProducts = await res.json();

  return {
    title: {absolute:product.title},
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: [product.thumbnail],
    },
  };
}

const SSGLayout = ({ children }: { children: ReactNode }) => {
  return (
    <section className="flex justify-center items-start min-h-screen p-8 ">
      <div className="w-full max-w-3xl">{children}</div>
    </section>
  );
};

export default SSGLayout;
