import Image from "next/image";

interface IProducts {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
}

export async function generateStaticParams() {
  const res = await fetch("https://dummyjson.com/products");
   if (!res.ok) {
    throw new Error("Failed to fetch data");
  }
  const data = await res.json();

  return data.products.map((product: IProducts) => ({
    id: product.id.toString(),
  }));
}

const page = async ({ params }: { params: { id: string } }) => {
  const { id } = await params;

  const res = await fetch(`https://dummyjson.com/products/${id}`);
  const product: IProducts = await res.json();
  return (
    <div className="w-full max-w-3xl bg-gray-800 shadow-xl rounded-2xl overflow-hidden">
      <div className="w-full h-96 flex justify-center">
        <Image src={product.thumbnail} alt={product.title} width={600} height={600}  className="object-contain" />
      </div>

      <div className="p-6 space-y-4">
        <h1 className="text-3xl font-bold text-white text-center">
          {product.title}
        </h1>
        <p className="text-gray-300 text-lg">{product.description}</p>
      </div>
    </div>
  );
};
export default page;
