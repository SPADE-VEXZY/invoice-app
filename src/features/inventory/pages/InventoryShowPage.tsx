import AuthLayout from "@/components/AuthLayout";
import BreadCrumb from "@/components/BreadCrumb";
import ProductDetailSection from "../components/ProductDetailSection";

const InventoryShowPage = () => {
  return (
    <AuthLayout className="m-5">
      <BreadCrumb
        Links={[{ name: "Inventory Module", href: "/dashboard/inventory" }]}
        currentPage="Inventory Detail"
      />
      <ProductDetailSection />
    </AuthLayout>
  );
};

export default InventoryShowPage;
