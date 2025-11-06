"use client";

import AuthLayout from "@/components/AuthLayout";
import InventoryEditSection from "../components/InventoryEditSection";
import BreadCrumb from "@/components/BreadCrumb";
import { useParams } from "next/navigation";

const InventoryEditPage = () => {
  const { id } = useParams();

  return (
    <AuthLayout className="m-5">
      <BreadCrumb
        Links={[
          { name: "Inventory Module", href: "/dashboard/inventory" },
          { name: "Inventory Detail", href: `/dashboard/inventory/${id}` },
        ]}
        currentPage="Edit"
      />
      <InventoryEditSection />
    </AuthLayout>
  );
};

export default InventoryEditPage;
