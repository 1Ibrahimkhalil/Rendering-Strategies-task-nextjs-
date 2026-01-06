import Image from "next/image";

import { Navbar } from "./Navbar";
import Link from "next/link";

export default function Header() {
  return (
    <header className="flex items-center py-4 ">
      <div>
        <Link href="/">
        
          <Image src="/logo.jpg" alt="logo" width={100} height={80} priority  />
        </Link>
      </div>
      <Navbar />
    </header>
  );
}
