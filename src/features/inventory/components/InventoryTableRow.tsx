import { Product } from "./InventoryTable";

const InventoryTableRow = ({product}: {product: Product}) => {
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
      <td className="px-6 py-4">{product.price}</td>
    </tr>
  );
};

export default InventoryTableRow;
