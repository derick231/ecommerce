import { SubmitHandler, useForm } from "react-hook-form";
import { ShippingFormInput, shippingFormSchema } from "../../../types";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";

interface ShippingFormProps{
  setShippingForm : (data:ShippingFormInput) => void
}

const ShippingForm = ({setShippingForm}: ShippingFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ShippingFormInput>({
    resolver: zodResolver(shippingFormSchema),
  });

  const router = useRouter()

  const handleShippingForm:SubmitHandler<ShippingFormInput> = (data) =>{
      setShippingForm(data)
      router.push("/cart?step=3")

  }

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit(handleShippingForm)}>
      <div className="flex flex-col gap-1">
        <label htmlFor="name" className="text-xs text-gray-500 font-medium">
          Name
        </label>
        <input
          className="border-b border-gray-300 py-2 outline-none text-sm"
          type="text"
          id="name"
          placeholder="John Doe"
          {...register("name")}
        />
        {errors.name && (
          <p className="text-xs text-red-500">{errors.name.message}</p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="email" className="text-xs text-gray-500 font-medium">
          Email
        </label>
        <input
          className="border-b border-gray-300 py-2 outline-none text-sm"
          type="email"
          id="email"
          placeholder="johndoe@gmail.com"
          {...register("email")}
        />
        {errors.email && (
          <p className="text-xs text-red-500">{errors.email.message}</p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="phone" className="text-xs text-gray-500 font-medium">
          Phone
        </label>
        <input
          className="border-b border-gray-300 py-2 outline-none text-sm"
          type="text"
          id="phone"
          placeholder="1234567890"
          {...register("phone")}
        />
        {errors.phone && (
          <p className="text-xs text-red-500">{errors.phone.message}</p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="address" className="text-xs text-gray-500 font-medium">
          Address
        </label>
        <input
          className="border-b border-gray-300 py-2 outline-none text-sm"
          type="text"
          id="address"
          placeholder="123 st, Anytown"
          {...register("address")}
        />
        {errors.address && (
          <p className="text-xs text-red-500">{errors.address.message}</p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="city" className="text-xs text-gray-500 font-medium">
          City
        </label>
        <input
          className="border-b border-gray-300 py-2 outline-none text-sm"
          type="text"
          id="city"
          placeholder="Kathmandu"
          {...register("city")}
        />
        {errors.city && (
          <p className="text-xs text-red-500">{errors.city.message}</p>
        )}
      </div>
      <button type="submit" className="bg-gray-800 text-white p-2 cursor-pointer flex justify-center items-center gap-1 hover:bg-black transition duration-300">
        Continue
        <ArrowRightIcon />
      </button>
    </form>
  );
};

export default ShippingForm;
