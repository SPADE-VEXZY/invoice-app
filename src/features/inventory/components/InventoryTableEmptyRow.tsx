import React from "react";

const InventoryTableEmptyRow = () => {
  return (
    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
      <th
        scope="row"
        colSpan={4}
        className="px-6 py-4 font-medium text-center text-gray-900 whitespace-nowrap dark:text-white"
      >
        There is no product yet.
      </th>
    </tr>
  );
};

export default InventoryTableEmptyRow;
