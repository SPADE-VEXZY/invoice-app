"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { debounce } from "lodash";
import { useRouter, useSearchParams } from "next/navigation";
import { productApiUrl } from "@/services/product";
import type { SetFetchUrl } from "./InventoryListSection";

type InventoryListActionBarProps = {
  setFetchUrl: SetFetchUrl
};

const InventoryListActionBar = ({
  setFetchUrl,
}: InventoryListActionBarProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const searchRef = useRef<HTMLInputElement>(null);

  const handleChange = debounce((e) => {
    const q = e.target.value;
    const params = new URLSearchParams(searchParams.toString());
    params.set("q", q);
    router.push(`?q=${params.get("q")}`);
    setFetchUrl(`${productApiUrl}?limit=3&q=${params.get("q")}`);
  }, 500);

  const handleClear = () => {
    router.push(`?`);
    setFetchUrl(`${productApiUrl}?limit=3`);
    searchRef.current?.value && (searchRef.current.value = "");
  };

  return (
    <div className="flex justify-between items-center mb-5">
      <div className="relative">
        <input
          ref={searchRef}
          type="text"
          onChange={handleChange}
          className="block p-2.5 w-full z-20 text-sm text-gray-900 bg-gray-50 rounded-lg  border border-gray-300 focus:ring-blue-500 focus:border-blue-500  dark:placeholder-gray-400 dark:text-white dark:focus:border-blue-500"
          placeholder="Search Products..."
          defaultValue={searchParams.get("q") || ""}
        />
        {searchRef.current?.value && (
          <X
            onClick={handleClear}
            className="cursor-pointer size-4 text-red-500 absolute right-1.5 top-[50%] translate-y-[-50%]"
          />
        )}
      </div>
      <div>
        <Link
          href={"/dashboard/inventory/create"}
          className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
        >
          Create Products
        </Link>
      </div>
    </div>
  );
};

export default InventoryListActionBar;
