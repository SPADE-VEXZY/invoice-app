"use client";

import useSWR from "swr";
import InventoryTableRow from "./InventoryTableRow";
import { fetchProducts, productApiUrl } from "@/services/product";
import InventoryTableEmptyRow from "./InventoryTableEmptyRow";

export interface Product {
  id: number;
  product_name: string;
  image: string;
  price: number | string;
  created_at: string;
  updated_at: string;
}

const InventoryTable = () => {
  const { data, isLoading } = useSWR(productApiUrl, fetchProducts);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  const products = data?.data;
  return (
    <div className="relative overflow-x-auto">
      <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
          <tr>
            <th scope="col" className="px-6 py-3">
              #
            </th>
            <th scope="col" className="px-6 py-3">
              Product name
            </th>

            <th scope="col" className="px-6 py-3">
              Update At
            </th>
            <th scope="col" className="px-6 py-3">
              Price
            </th>
          </tr>
        </thead>
        <tbody>
          {products && products.length > 0 ? (
            products.map((product: Product) => (
              <InventoryTableRow key={product.id} product={product} />
            ))
          ) : (
            <InventoryTableEmptyRow/>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default InventoryTable;
