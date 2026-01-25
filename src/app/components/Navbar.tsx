"use client";

import Image from "next/image";
import Link from "next/link";
import SearchBar from "./SearchBar";
import { BellIcon, HouseIcon} from "@phosphor-icons/react";
import ShoppingCart from "./ShoppingCart";

const Navbar = () => {
  return (
    <nav className="w-full flex justify-between items-center border-b border-gray-200 p-3">
      {/* left */}
      <Link href="/" className="flex items-center">
        <Image
          src="/logo.png"
          alt="logo"
          width={36}
          height={36}
          className="w-6 h-6 md:w-9 md:h-9"
        />
        <p className="text-md font-medium tracking-wider uppercase hidden md:block">
          TrendDer
        </p>
      </Link>

      {/* Right */}

      <div className="flex gap-3 items-center text-gray-500">
        <SearchBar />
        <Link href="/">
          <HouseIcon size={20} />
        </Link>
        <BellIcon size={20} />
        <ShoppingCart/>
        
        <Link href="/login">
            Sign in
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
