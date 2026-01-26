"use client";

import { ShoppingCartIcon } from "@phosphor-icons/react";
import Link from "next/link";
import useCartStore from "../stores/cartStores";

const ShoppingCart = () => {
  const cart = useCartStore((s) => s.cart);
  const hasHydrated = useCartStore((s) => s.hasHydrated);

  if (!hasHydrated) return null;
  return (
    <Link href="/cart" className="relative">
      <ShoppingCartIcon size={20} />
      <span className="text-gray-500 font-medium text-xs absolute -top-3 left-3 bg-amber-400  w-4 h-4 flex justify-center items-center rounded-full ">
        {cart.reduce((acc, item) => acc + item.quantity, 0)}
      </span>
    </Link>
  );
};

export default ShoppingCart;
