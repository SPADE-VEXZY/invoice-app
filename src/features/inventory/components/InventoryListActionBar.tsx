import Link from "next/link";

const InventoryListActionBar = () => {
  return (
    <div className="flex justify-between items-center mb-5">
      <div>
        <input
          type="search"
          className="block p-2.5 w-full z-20 text-sm text-gray-900 bg-gray-50 rounded-lg  border border-gray-300 focus:ring-blue-500 focus:border-blue-500  dark:placeholder-gray-400 dark:text-white dark:focus:border-blue-500"
          placeholder="Search Products..."
        />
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
