import Link from "next/link";
import React from "react";

export const Navbar = () => {
  return (
    <nav className=" w-[90%] flex justify-center items-center ">
      <ul className=" w-full  flex justify-center space-x-6 text-2xl">
        <li>
          <Link href="/">HOME</Link>
        </li>
        <li>
          <Link href="/ssr">SSR</Link>
        </li>
        <li>
          <Link href="/csr">CSR</Link>
        </li>
        <li>
          <Link href="/ssg">SSG</Link>
        </li>
        <li>
          <Link href="/isr">ISR</Link>
        </li>
      </ul>
    </nav>
  );
};
