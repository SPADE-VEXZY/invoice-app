import ProductCreateForm from "./ProductCreateForm";

const InventoryCreateSection = () => {
  return (
    <section>
      <h1 className="text-2xl font-bold text-gray-800 mb-5">
        Create New Product
      </h1>
      <ProductCreateForm />
    </section>
  );
};

export default InventoryCreateSection;
