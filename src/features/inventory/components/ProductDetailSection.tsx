"use client";

import { fetchProducts, productApiUrl } from "@/services/product";
import Link from "next/link";
import { useParams } from "next/navigation";
import useSWR from "swr";

const ProductDetailSection = () => {
  const { id } = useParams();

  const { data, isLoading, error } = useSWR(
    `${productApiUrl}/${id}`,
    fetchProducts
  );
  const productData = data?.data;

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <section>
      <h1 className="text-2xl font-bold text-gray-800 mb-5">
        Product Detail
      </h1>

      <div className="relative overflow-x-auto">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <tbody>
            <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
              <th
                scope="row"
                className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
              >
                ID
              </th>
              <td className="px-6 py-4">{productData?.id}</td>
            </tr>
            <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
              <th
                scope="row"
                className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
              >
                Product Name
              </th>
              <td className="px-6 py-4">{productData?.product_name}</td>
            </tr>
            <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
              <th
                scope="row"
                className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
              >
                Price
              </th>
              <td className="px-6 py-4">{productData?.price}</td>
            </tr>
            <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
              <th
                scope="row"
                className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
              >
                Update At
              </th>
              <td className="px-6 py-4">{productData?.updated_at}</td>
            </tr>
            <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
              <th
                scope="row"
                className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
              >
                Create At
              </th>
              <td className="px-6 py-4">{productData?.created_at}</td>
            </tr>
          </tbody>
        </table>

        <div className="fixed bottom-0 right-0 mb-10 mr-10">
          <Link
            href={`/dashboard/inventory/${id}/edit`}
            type="button"
            className="py-2.5 px-5 me-2 mb-2 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
          >
            Edit Product
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductDetailSection;
