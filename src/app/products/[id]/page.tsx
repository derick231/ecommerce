import Image from "next/image"
import { ProductType } from "../../../../types"
import ProductInteractions from "@/app/components/ProductInteractions"
import { title } from "process"
import { describe } from "zod/v4/core"

// Temporary
const product: ProductType ={
     id: 1,
    name: "Adidas CoreFit T-Shirt",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 39.9,
    sizes: ["s", "m", "l", "xl", "xxl"],
    colors: ["gray", "purple", "green"],
    images: {
      gray: "/products/1g.png",
      purple: "/products/1p.png",
      green: "/products/1gr.png",
    },
}

export const generateMetadata = async({params}:{params:{id:string}})=>{
    return{
        title: product.name,
        describe: product.description
    }
}


const Productpage = async({params,searchParams}: {params:Promise<{id:string}>,searchParams:Promise<{color:string, size:string}>}) => {

    const {size, color} = await searchParams

    const selectedSize = (size || product.sizes[0] as string)
    const selectedColor = (color || product.colors[0] as string)

  return (
    <>
    <div className="flex flex-col lg:flex-row gap-4 md:gap-12 mt-12">
        {/* Image */}
        <div className="relative w-full lg:w-5/12 aspect-[2/3]">
            <Image src={product.images[selectedColor]} alt={product.name} fill className="object-contain rounded-md"/>

        </div>
        {/* details */}
        <div className="w-full lg:w-7/12 flex flex-col gap-4">
        <h1 className="text-2xl font-medium">{product.name}</h1>
        <p className="text-gray-500">{product.description}</p>
        <h2 className="text-2xl font-semibold">${product.price.toFixed(2)}</h2>
        {/* Interactions */}
        <ProductInteractions product={product} selectedColor={selectedColor} selectedSize={selectedSize}/>



        </div>
    </div>
    </>
  )
}

export default Productpage