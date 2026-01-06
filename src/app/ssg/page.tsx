import Image from "next/image";
import Link from "next/link";

interface IProducts {
  id: number;
  title: string;
  body: string;
  thumbnail:string
}

interface PostsResponse {
  products: IProducts[];
}

async function getProducts() {
  const res = await fetch("https://dummyjson.com/products");
   if (!res.ok) {
    throw new Error("Failed to fetch data");
  }
  const data: PostsResponse = await res.json();
  return data.products;
}

const SsgRendering = async () => {
  const products = await getProducts();
  return (
    <div className="flex flex-wrap justify-center gap-4">
      { products.map((product) => (
                <div
                  key={product.id}
                  className="w-1/5 min-w-[200px] flex flex-col justify-between items-center bg-gray-900 rounded-2xl p-6"
                >
                  <div className="w-full h-60 overflow-hidden flex justify-center items-center">
                    <Image
                      src={product.thumbnail}
                      alt={product.title}
                      width={150}
                      height={150}
                      className="object-contain"
                    />
                  </div>
                  <h3 className="text-center mt-2">{product.title}</h3>
                  <Link href={`/ssg/${product.id}`}>Product Details</Link>
                </div>
              ))}
    </div>
  );
};

export default SsgRendering;
