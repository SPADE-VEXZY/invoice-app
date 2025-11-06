"use client";

import { storeProduct } from "@/services/product";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

type ProductFormData = {
  product_name: string;
  price: number;
  confirm: boolean;
  back_to_lists?: boolean;
};

const ProductCreateForm = () => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ProductFormData>();

  const onSubmit = async (data: ProductFormData) => {
    try {
      const res = await storeProduct({
        product_name: data.product_name,
        price: data.price,
      });
      const resData = await res.json();

      if (!res.ok) {
        throw new Error(resData.message || "Failed to create product");
      }

      toast.success("Product created successfully");
      reset({ back_to_lists: false });
      data.back_to_lists && router.push("/dashboard/inventory");
      // router.push(`/dashboard/inventory/${resData.data.id}`);
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-2 gap-5">
      {/* Product name */}
      <div className="col-span-1">
        <label
          htmlFor="product_name"
          className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
        >
          Product Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="product_name"
          {...register("product_name", {
            required: "Product name is required",
          })}
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          placeholder="e.g. apple..."
        />
        {errors.product_name && (
          <p className="text-red-500 text-sm mt-1">
            {errors.product_name.message}
          </p>
        )}
      </div>

      <div className="col-span-1"></div>

      {/* Price */}
      <div className="col-span-1">
        <label
          htmlFor="price"
          className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
        >
          Price <span className="text-red-500">*</span>
        </label>
        <input
          type="number"
          id="price"
          {...register("price", {
            required: "Price is required",
            valueAsNumber: true,
            min: { value: 1, message: "Price must be greater than 0" },
          })}
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          placeholder="600..."
        />
        {errors.price && (
          <p className="text-red-500 text-sm mt-1">{errors.price.message}</p>
        )}
      </div>

      <div className="col-span-1" />

      {/* Confirm checkbox */}
      <div className="col-span-1">
        <div className="flex items-start">
          <div className="flex items-center h-5">
            <input
              id="confirm"
              type="checkbox"
              {...register("confirm", { required: "Please confirm first" })}
              className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-50 dark:bg-gray-700 dark:border-gray-600"
            />
          </div>
          <label
            htmlFor="confirm"
            className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300 select-none"
          >
            I confirmed all information are correct
          </label>
        </div>
        {errors.confirm && (
          <p className="text-red-500 text-sm ms-6">{errors.confirm.message}</p>
        )}
      </div>

      <div className="col-span-1" />

      <div className="col-span-1 mb-6">
        <div className="flex items-start">
          <div className="flex items-center h-5">
            <input
              id="back_to_lists"
              defaultChecked
              type="checkbox"
              {...register("back_to_lists")}
              className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-50 dark:bg-gray-700 dark:border-gray-600"
            />
          </div>
          <label
            htmlFor="back_to_lists"
            className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300 select-none"
          >
            Back to product lists after created
          </label>
        </div>
      </div>

      <div className="col-span-1" />

      {/* Submit button */}
      <div className="col-span-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className={`text-white ${
            isSubmitting ? "bg-blue-500" : "bg-blue-700 hover:bg-blue-800"
          } focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800`}
        >
          {isSubmitting ? "Loading..." : "Create Product"}
        </button>
      </div>
    </form>
  );
};

export default ProductCreateForm;
