"use client";

import { ArrowBigRightDash, Edit, Trash2 } from "lucide-react";
import { Product } from "./InventoryTable";
import Link from "next/link";
import { deleteProduct, productApiUrl } from "@/services/product";
import toast from "react-hot-toast";
import { useSWRConfig } from "swr";

const InventoryTableRow = ({ product }: { product: Product }) => {
  const { mutate } = useSWRConfig();

  const handleDelete = async () => {
    if (!confirm(`Are you sure you want to delete ${product.product_name}?`))
      return;
    console.log(product.id);
    try {
      const res = await deleteProduct(product.id);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to delete product");
      }
      toast.success(data.message);
      // mutate(productApiUrl);
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
      <td className="px-6 py-4">{product.id}</td>
      <th
        scope="row"
        className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
      >
        {product.product_name}
      </th>
      <td className="px-6 py-4">{product.updated_at}</td>
      <td className="px-6 py-4 text-end">{product.price}</td>
      <td className="px-6 py-4 flex gap-4 items-center justify-end">
        <button className="cursor-pointer" onClick={handleDelete}>
          <Trash2 className="border p-1 rounded-lg size-7" />
        </button>
        <Link href={`/dashboard/inventory/${product.id}/edit`}>
          <Edit className="border p-1 rounded-lg size-7" />
        </Link>
        <Link href={`/dashboard/inventory/${product.id}`}>
          <ArrowBigRightDash className="border p-1 rounded-lg size-7" />
        </Link>
      </td>
    </tr>
  );
};

export default InventoryTableRow;
