"use client";

import InventoryListActionBar from "./InventoryListActionBar";
import InventoryTable from "./InventoryTable";
import InventoryPagination from "./InventoryPagination";
import useProduct from "../hooks/useProduct";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { fetchProducts, productApiUrl } from "@/services/product";
import useSWR from "swr";

const InventoryListSection = () => {

    const searchParams = useSearchParams();

  const [fetchUrl, setFetchUrl] = useState(
    `${productApiUrl}?limit=3&${searchParams.toString()}`
  );
  const { data, isLoading, error } =  useSWR(
    fetchUrl,
    fetchProducts
  );
  console.log(data?.data)

  return (
    <section>
      <h3 className="font-bold text-2xl mb-5 text-gray-800">Inventory Lists</h3>
      <InventoryListActionBar setFetchUrl={setFetchUrl} />
      <InventoryTable data={data} isLoading={isLoading} />
      <InventoryPagination
        className="mt-5"
        data={data}
        setFetchUrl={setFetchUrl}
      />
    </section>
  );
};

export default InventoryListSection;
