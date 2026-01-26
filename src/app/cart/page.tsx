"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { CartItemType, ShippingFormInput } from "../../../types";
import { ArrowRightIcon, TrashIcon } from "@phosphor-icons/react";
import ShippingForm from "../components/ShippingForm";
import PaymentForm from "../components/PaymentForm";
import { useState } from "react";
import Image from "next/image";
import useCartStore from "../stores/cartStores";
import { toast } from "react-toastify";

const steps = [
  {
    id: 1,
    title: "Shopping Cart",
  },
  {
    id: 2,
    title: "Shipping Address",
  },
  {
    id: 3,
    title: "Payment Method",
  },
];

// Temporary
// const cartItems: CartItemType = [
//   {
//     id: 1,
//     name: "Adidas CoreFit T-Shirt",
//     shortDescription:
//       "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//     description:
//       "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//     price: 39.9,
//     sizes: ["s", "m", "l", "xl", "xxl"],
//     colors: ["gray", "purple", "green"],
//     images: {
//       gray: "/products/1g.png",
//       purple: "/products/1p.png",
//       green: "/products/1gr.png",
//     },
//     quantity: 1,
//     selectedSize: "m",
//     selectedColor: "green",
//   },
//   {
//     id: 2,
//     name: "Puma Ultra Warm Zip",
//     shortDescription:
//       "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//     description:
//       "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//     price: 59.9,
//     sizes: ["s", "m", "l", "xl"],
//     colors: ["gray", "green"],
//     images: { gray: "/products/2g.png", green: "/products/2gr.png" },
//     quantity: 1,
//     selectedSize: "l",
//     selectedColor: "gray",
//   },
//   {
//     id: 3,
//     name: "Nike Air Essentials Pullover",
//     shortDescription:
//       "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//     description:
//       "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//     price: 69.9,
//     sizes: ["s", "m", "l"],
//     colors: ["green", "blue", "black"],
//     images: {
//       green: "/products/3gr.png",
//       blue: "/products/3b.png",
//       black: "/products/3bl.png",
//     },
//     quantity: 1,
//     selectedSize: "s",
//     selectedColor: "black",
//   },
// ];

const CartPage = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [shippingForm, setShippingForm] = useState<ShippingFormInput>();

  const {cart,removeFromCart} = useCartStore()

  const activeStep = parseInt(searchParams.get("step") || "1");
  return (
    <div className="flex flex-col mt-12 justify-center items-center gap-8">
      {/* title */}
      <h1 className="text-2xl font-medium">Your Shopping Cart</h1>
      {/* steps */}
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
        {steps.map((step) => (
          <div
            className={`flex items-center gap-2 border-b-2 pb-4 ${step.id === activeStep ? "border-gray-800" : "border-gray-400"}`}
            key={step.id}
          >
            <div
              className={`w-6 h-6 p-4 rounded-full flex items-center justify-center ${step.id === activeStep ? "bg-gray-800 " : "bg-gray-400"} text-white`}
            >
              {step.id}
            </div>
            <p
              className={`text-sm font-medium ${step.id === activeStep ? "text-gray-800" : "text-gray-400"}`}
            >
              {step.title}
            </p>
          </div>
        ))}
      </div>
      {/* steps and details */}
      <div className="flex flex-col lg:flex-row w-full gap-16 mb-16">
        {/* steps */}
        <div className="w-full h-max lg:w-7/12 border-1 border-gray-100 shadow-lg rounded-lg p-8 flex flex-col gap-8">
          {activeStep === 1 ? (
            cart.map((item) => (
              <div className="flex justify-between items-center" key={item.id+item.selectedColor+item.selectedSize}>
                {/* image and details */}
                <div className="flex gap-8">
                  {/* image */}
                  <div className="relative w-32 h-32 bg-gray-50 rounded-lg overflow-hidden ">
                    <Image
                      src={item.images[item.selectedColor]}
                      alt={item.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                  {/* item details */}
                  <div className="flex flex-col justify-between">
                    <div className="flex flex-col gap-1">
                      <h1 className="font-semibold">{item.name}</h1>
                      <p className="text-gray-500 text-xs">
                        Quanity: {item.quantity}
                      </p>
                      <p className="text-gray-500 text-xs">
                        Size: {item.selectedSize}
                      </p>
                      <p className="text-gray-500 text-xs">
                        Color: {item.selectedColor}
                      </p>
                    </div>
                    <p className="font-semibold ">${item.price.toFixed(2)}</p>
                  </div>
                </div>
                {/* delete button */}
                <div onClick={()=>removeFromCart(item)} className="w-8 h-8 flex rounded-full hover:bg-red-200 transition duration-300 justify-center items-center bg-red-100 text-red-400">
                  <TrashIcon className="w-4 h-4" />
                </div>
              </div>
            ))
          ) : activeStep === 2 ? (
            <ShippingForm setShippingForm={setShippingForm} />
          ) : activeStep === 3 && shippingForm ? (
            <PaymentForm />
          ) : (
            <p>Please fill the shipping form.</p>
          )}
        </div>
        {/* details */}
        <div className="w-full lg:w-5/12 border-1 h-max border-gray-100 shadow-lg rounded-lg p-8 flex flex-col gap-8">
          <h2 className="font-semibold">Cart Details</h2>
          <div className="text-sm flex justify-between ">
            <p className="text-gray-500">Subtotal</p>
            <span className="font-medium">
              $
              {cart
                .reduce((acc, item) => acc + item.price * item.quantity, 0)
                .toFixed(2)}
            </span>
          </div>
          <div className="text-sm flex justify-between ">
            <p className="text-gray-500">Discount(10%)</p>
            <span className="font-medium">$10</span>
          </div>
          <div className="text-sm flex justify-between">
            <p className="text-gray-500">Shipping Fee</p>
            <span className="font-medium">$10</span>
          </div>
          <hr className="border-gray-500" />
          <div className="flex justify-between font-semibold">
            <p>Total</p>
            <span>
              $
              {cart
                .reduce((acc, item) => acc + item.price * item.quantity, 0)
                .toFixed(2)}
            </span>
          </div>
          {activeStep === 1 && (
            <button
              onClick={() => router.push("/cart?step=2")}
              className="bg-gray-800 text-white p-2 cursor-pointer flex justify-center items-center gap-1 hover:bg-black transition duration-300"
            >
              Continue
              <ArrowRightIcon />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartPage;
