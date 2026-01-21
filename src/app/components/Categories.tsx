"use client";

import {
  BoxingGloveIcon,
  BriefcaseIcon,
  DressIcon,
  FootprintsIcon,
  HoodieIcon,
  ShirtFoldedIcon,
  ShoppingBagIcon,
  SunglassesIcon,
  TShirtIcon,
} from "@phosphor-icons/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const categories = [
  {
    name: "All",
    icon: <ShoppingBagIcon className="w-4 h-4" />,
    slug: "all",
  },
  {
    name: "T-shirts",
    icon: <TShirtIcon className="w-4 h-4" />,
    slug: "t-shirts",
  },
  {
    name: "Shoes",
    icon: <FootprintsIcon className="w-4 h-4" />,
    slug: "shoes",
  },
  {
    name: "Accessories",
    icon: <SunglassesIcon className="w-4 h-4" />,
    slug: "accessories",
  },
  {
    name: "Bags",
    icon: <BriefcaseIcon className="w-4 h-4" />,
    slug: "bags",
  },
  {
    name: "Dresses",
    icon: <DressIcon className="w-4 h-4" />,
    slug: "dresses",
  },
  {
    name: "Jackets",
    icon: <HoodieIcon className="w-4 h-4" />,
    slug: "jackets",
  },
  {
    name: "Gloves",
    icon: <BoxingGloveIcon className="w-4 h-4" />,
    slug: "gloves",
  },
];

const Categories = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname()

  const selectedCategory = searchParams.get("category");

  const handleChange = (value:string | null)=>{
    const params = new URLSearchParams(searchParams)
    params.set("category", value || "all")
    router.push(`${pathname}?${params.toString()}`,{scroll:false})
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-2 p-2 bg-gray-100 rounded-lg mb-4 text-sm ">
      {categories.map((category) => (
        <div
          className={`flex gap-2 items-center justify-center px-2 py-1 cursor-pointer rounded-md ${category.slug === selectedCategory ? "bg-white" : "text-gray-500"}`}
          key={category.name}
          onClick={()=>handleChange(category.slug)}
        >
          {category.icon}
          {category.name}
        </div>
      ))}
    </div>
  );
};

export default Categories;
