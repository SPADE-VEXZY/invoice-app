import InventoryListActionBar from "./InventoryListActionBar";
import InventoryTable from "./InventoryTable";

const InventoryListSection = () => {
  return (
    <section>
      <h3 className="font-bold text-2xl mb-5 text-gray-800">Inventory Lists</h3>
      <InventoryListActionBar/>
      <InventoryTable />
    </section>
  );
};

export default InventoryListSection;
