"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ProductType } from "../../../types";
import { MinusIcon, MoneyIcon, PlusIcon } from "@phosphor-icons/react";
import { useState } from "react";
import useCartStore from "../stores/cartStores";
import { toast } from "react-toastify";

const ProductInteractions = ({
  product,
  selectedSize,
  selectedColor,
}: {
  product: ProductType;
  selectedSize: string;
  selectedColor: string;
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [quantity, setQuantiy] = useState(1);
  const {addToCart} = useCartStore()

  const handleChangeType = (type: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(type, value);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleAddToCart =()=>{
    addToCart({
        ...product,
        selectedColor,
        selectedSize,
        quantity
    })
    toast.success("product added to cart")
  }

  return (
    <div className="flex flex-col gap-4">
      {/* size */}
      <div className="flex flex-col gap-2 text-sm">
        <span className="text-gray-500">Sizes</span>
        <div className="flex gap-2 items-center">
          {product.sizes.map((size) => (
            <div
              onClick={() => handleChangeType("size", size)}
              className={`p-[2px] cursor-pointer border-1 ${selectedSize === size ? "border-gray-800" : "border-gray-300"}`}
              key={size}
            >
              <div
                className={`w-6 h-6 p-2 uppercase text-xs flex items-center justify-center ${selectedSize === size ? "bg-black text-white" : "bg-white text-black"} `}
              >
                {size}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* color */}
      <div className="flex flex-col gap-2 text-sm">
        <span className="text-gray-500">Colors</span>
        <div className="flex items-center gap-2">
          {product.colors.map((color) => (
            <div
              onClick={() => handleChangeType("color", color)}
              key={color}
              className={` p-[1.5px] cursor-pointer border-1 ${selectedColor === color ? "border-gray-800" : "border-gray-300"}`}
            >
              <div className="w-6 h-6 " style={{ background: color }} />
            </div>
          ))}
        </div>
      </div>
      {/* quantity */}
      <div className="flex flex-col gap-2 text-sm">
        <span className="text-gray-500">Quantity</span>
        <div className="flex items-center">
          <button
            onClick={() => {
              if (quantity > 1) {
                setQuantiy((prev) => prev - 1);
              }
            }}
            className="p-1 border-1 border-gray-300 cursor-pointer"
          >
            <MinusIcon size={15} />
          </button>
          <span className="px-2">{quantity}</span>
          <button
            onClick={() => setQuantiy((prev) => prev + 1)}
            className="p-1 border-1 border-gray-300 cursor-pointer"
          >
            <PlusIcon size={15} />
          </button>
        </div>
      </div>
      {/* buttons */}
      <button onClick={()=>handleAddToCart()} className="p-2 cursor-pointer text-sm shadow-md font-medium border border-gray-300 rounded-md bg-gray-800 text-white flex items-center justify-center gap-2">
        <PlusIcon />
        Add to cart
      </button>
      <button className="p-2 cursor-pointer text-sm font-medium shadow-md border rounded-md border-gray-300 flex items-center justify-center gap-2">
        <MoneyIcon />
        Buy now
      </button>
    </div>
  );
};

export default ProductInteractions;
