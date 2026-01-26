"use client";

import Link from "next/link";
import { ProductType } from "../../../types";
import Image from "next/image";
import { ShoppingCartIcon } from "@phosphor-icons/react";
import { useState } from "react";
import useCartStore from "../stores/cartStores";
import { toast } from "react-toastify";

const ProductCard = ({ product }: { product: ProductType }) => {
  const [productTypes, setProductTypes] = useState({
    size: product.sizes[0],
    color: product.colors[0],
  });

  const handleProductType = ({
    type,
    value,
  }: {
    type: "size" | "color";
    value: string;
  }) => {
    setProductTypes((prev) => ({
      ...prev,
      [type]: value,
    }));
  };

  const {addToCart} = useCartStore()

  const handleAddToCart = () =>{
    addToCart({
      ...product,
      quantity:1,
      selectedSize:productTypes.size,
      selectedColor:productTypes.color
    })
    toast.success("Product added to cart")
  }

  return (
    <div className="shadow-lg rounded-lg overflow-hidden">
      {/* image */}
      <Link href={`/products/${product.id}`}>
        <div className="relative aspect-[2/3]">
          <Image
            src={product.images[productTypes.color]}
            alt={product.name}
            fill
            className="object-cover hover:scale-110 duration-500 ease-in-out transition-all"
          />
        </div>
      </Link>

      {/* product detail */}
      <div className="flex flex-col gap-4 p-4">
        <h1 className="font-medium">{product.name}</h1>
        <p className="text-sm text-gray-500">{product.shortDescription}</p>
        {/* Product Types */}
        <div className="flex gap-12 text-sm items-center">
          {/* Sizes */}
          <div className="flex flex-col gap-1">
            <span className="text-gray-500 text-center">Size</span>
            <select
              name="size"
              id="size"
              className="ring ring-gray-300 rounded-md px-2 py-1 outline-0"
              onChange={(e) =>
                handleProductType({ type: "size", value: e.target.value })
              }
            >
              {product.sizes.map((size) => (
                <option key={size} value={size}>
                  {size.toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          {/* Colors */}
          <div className="flex flex-col gap-1">
            <span className="text-gray-500 text-center">Color</span>
            <div className="flex items-center gap-2">
              {product.colors.map((color) => (
                <div
                  key={color}
                  className={`cursor-pointer border-1 ${productTypes.color === color ? "border-gray-500" : "border-gray-200"} rounded-full p-[1.5px]`}
                  onClick={() =>
                    handleProductType({ type: "color", value: color })
                  }
                >
                  <div
                    className="h-[14px] w-[14px] rounded-full"
                    style={{ background: color }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* price and add to cart */}
        <div className="flex justify-between items-center">
          <div className="font-medium">${product.price.toFixed(2)}</div>
          <button onClick={handleAddToCart} className="flex gap-2 items-center px-2 py-1 ring-1 ring-gray-200 rounded-md shadow-lg text-sm cursor-pointer hover:bg-black hover:text-white transition-all duration-300">
            <ShoppingCartIcon size={18} />
            <span>Add to cart</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
