"use client";

import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import useSWR from "swr";
import toast from "react-hot-toast";

import {
  fetchProducts,
  productApiUrl,
  updateProduct,
} from "@/services/product";

type ProductFormData = {
  product_name: string;
  price: number;
  confirm: boolean;
};

const InventoryEditForm = () => {
  const { id } = useParams();

  const router = useRouter();

  // Fetch existing product data
  const {
    data: response,
    error,
    isLoading,
  } = useSWR(`${productApiUrl}/${id}`, fetchProducts);
  const initialData = response?.data;
  console.log(initialData);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormData>();

  const onSubmit = async (data: ProductFormData) => {
    try {
      const res = await updateProduct(id, {
        product_name: data.product_name,
        price: data.price,
      });
      const resData = await res.json();

      if (!res.ok)
        throw new Error(resData.message || "Failed to update product");

      toast.success("Product updated successfully");
      router.push("/dashboard/inventory");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  if (isLoading) return <div>Loading product...</div>;
  if (error) return <div className="text-red-500">Failed to load product.</div>;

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
          defaultValue={initialData.product_name}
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

      <div className="col-span-1" />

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
          defaultValue={initialData.price}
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

      {/* Submit button */}
      <div className="col-span-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className={`text-white ${
            isSubmitting ? "bg-blue-500" : "bg-blue-700 hover:bg-blue-800"
          } focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800`}
        >
          {isSubmitting ? "Updating..." : "Update Product"}
        </button>
      </div>
    </form>
  );
};

export default InventoryEditForm;
