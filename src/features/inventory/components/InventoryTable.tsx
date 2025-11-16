"use client";

import InventoryTableRow from "./InventoryTableRow";
import InventoryTableEmptyRow from "./InventoryTableEmptyRow";
import InventoryTableSkeletonRow from "./InventoryTableSkeletonRow";
import useProduct from "../hooks/useProduct";

export interface Product {
  id: number;
  product_name: string;
  image: string;
  price: number | string;
  created_at: string;
  updated_at: string;
}

type ApiResponse = {
  data: Product[];
  // Add other properties from your API response if they exist
  // e.g., pagination, total, etc.
};

type InventoryTableProps = {
  data?: ApiResponse;
  isLoading: boolean;
};

const InventoryTable = ({ data, isLoading }: InventoryTableProps) => {


  const products = data?.data;
  console.log(products);

  //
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
            <th scope="col" className="px-6 py-3 text-end">
              Price
            </th>
            <th scope="col" className="px-6 py-3 text-end">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            Array.from({ length: 3 }).map((_, idx) => (
              <InventoryTableSkeletonRow key={idx} />
            ))
          ) : products && products.length > 0 ? (
            products.map((product: Product) => (
              <InventoryTableRow key={product.id} product={product} />
            ))
          ) : (
            <InventoryTableEmptyRow />
          )}
        </tbody>
      </table>
    </div>
  );
};

export default InventoryTable;
