const InventoryTableSkeletonRow = () => {
  return (
    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 animate-pulse">
      <td className="px-6 py-4">
        <div className="h-5 w-6 bg-gray-200 rounded dark:bg-gray-700" />
      </td>
      <th
        scope="row"
        className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
      >
        <div className="h-5 w-40 bg-gray-200 rounded dark:bg-gray-700" />
      </th>
      <td className="px-6 py-4">
        <div className="h-5 w-36 bg-gray-200 rounded dark:bg-gray-700" />
      </td>
      <td className="px-6 py-4 text-end">
        <div className="inline-block h-5 w-16 bg-gray-200 rounded dark:bg-gray-700" />
      </td>
      <td className="px-6 py-4 flex gap-4 items-center justify-end">
        <div className="border p-1 rounded-lg size-7 bg-gray-200 dark:bg-gray-700" />
        <div className="border p-1 rounded-lg size-7 bg-gray-200 dark:bg-gray-700" />
        <div className="border p-1 rounded-lg size-7 bg-gray-200 dark:bg-gray-700" />
      </td>
    </tr>
  );
};

export default InventoryTableSkeletonRow;
