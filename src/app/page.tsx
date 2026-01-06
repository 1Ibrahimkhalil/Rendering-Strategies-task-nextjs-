import Image from "next/image";

 
const page = () => {
  return (
    <section >
      <h1 className="text-3xl font-bold mb-6 text-center">Next.js Rendering Strategies</h1>
      <div className="w-full flex justify-center-safe">
        <Image
          src="/images/8621f7552936714218968c7f8a26919ff9e573c3-1536x1024.webp"
          width={800}
          height={400}
          alt="hero image"
        />
      </div>
      
   
    </section>
  );
};

export default page;
