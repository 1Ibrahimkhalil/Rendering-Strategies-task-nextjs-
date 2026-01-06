"use client";

import { ProductsSkeleton } from "@/components/productsSkelaton";
import Image from "next/image";
import { useEffect, useState } from "react";
import GlobalError from "../error";

interface IProducts {
  id: number;
  title: string;
  description: string;
  image: string;
}
const CsrRendering = () => {
  const [products, setProducts] = useState<IProducts[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
 

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        if (!res.ok) {
          throw new Error("Failed to fetch products from API");
        }
        const data = await res.json();

        setProducts(data);
      } catch (err) {
       
    console.log();
    
      
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);
  if (isLoading) return <ProductsSkeleton />;

  return (
    <div className="flex flex-wrap justify-center gap-4">
      {products.map((product) => (
        <div
          key={product.id}
          className="w-1/5 min-w-[200px] flex flex-col justify-between items-center bg-gray-900 rounded-2xl p-6"
        >
          <div className="w-full h-60 overflow-hidden flex justify-center items-center">
            <Image
              src={product.image}
              alt={product.title}
              width={150}
              height={150}
              className="object-contain"
            />
          </div>
          <h3 className="text-center mt-2">{product.title}</h3>
        </div>
      ))}
    </div>
  );
};

export default CsrRendering;
