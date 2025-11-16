"use client";

import { productApiUrl } from "@/services/product";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SetFetchUrl } from "./InventoryListSection";

type InventoryPaginationProps = {
  className?: string;
  data: any;
  setFetchUrl: SetFetchUrl;
};

const InventoryPagination = ({
  className = "",
  data,
  setFetchUrl,
}: InventoryPaginationProps) => {


  //
  const searchParams = useSearchParams();
  const router = useRouter();

  const [limit, setLimit] = useState<string>("3");
  useEffect(() => {
    setLimit(searchParams.get("limit") || "3");
  }, [searchParams]);

  const currentPage = searchParams.get("page") || "1";

  const lastPage = data?.meta?.last_page;
  const limitSelectRef = useRef<HTMLSelectElement>(null);

  const handleNext = () => {
    const nextUrl = data.links.next.replace("http://", "https://");
    const url = new URL(nextUrl);
    router.push(`${url.search}&last_page=${lastPage}`);
    setFetchUrl(nextUrl);
  };

  const handlePrevious = () => {
    const prevUrl = data?.links.prev.replace("http://", "https://");
    const url = new URL(prevUrl);
    router.push(`${url.search}&last_page=${lastPage}`);
    setFetchUrl(prevUrl);
  };

  const handleLimit = () => {
    const limit = limitSelectRef?.current?.value;
    const searchParamsObj = Object.fromEntries(searchParams.entries());
    const newSearchParams = new URLSearchParams({
      ...searchParamsObj,
      limit: limit || "",
      page: "1",
    });
    setFetchUrl(`${productApiUrl}?${newSearchParams.toString()}`);
    router.push(`?${newSearchParams.toString()}`);
  };

  //

  return (
    <>
      <div className={`flex justify-between items-center ${className}`}>
        <div>
          <label htmlFor="">Limit</label>
          <select
            ref={limitSelectRef}
            id="countries"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 block w-full py-0.5 px-5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-gray-500 dark:focus:border-gray-500"
            onChange={handleLimit}
            value={limit}
          >
            <option value={"3"}>3</option>
            <option value={"5"} >5</option>
            <option value={'10'} >10</option>
          </select>
        </div>
        <div className="flex justify-center items-center gap-3">
          <button
            type="button"
            onClick={handlePrevious}
            disabled={!data?.links.prev}
            className=" disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center px-4 h-10  text-base font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
          >
            Previous
          </button>
          <div className="flex justify-center items-center gap-1">
            <h3>{currentPage}</h3>
            <span>/</span>
            <h3>{lastPage || searchParams.get("last_page")}</h3>
          </div>
          <button
            type="button"
            onClick={handleNext}
            disabled={!data?.links.next}
            className="disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center px-4 h-10 text-base font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
};

export default InventoryPagination;
