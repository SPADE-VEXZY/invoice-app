"use client";

import BreadCrumb from "@/components/BreadCrumb";
import InventoryList from "../components/InventoryListSection";
import AuthLayout from "@/components/AuthLayout";

const InventoryPage = () => {
  return (
    <AuthLayout className="m-5">
      <BreadCrumb currentPage="Inventory Module" />
      <InventoryList/>
    </AuthLayout>
  );
};

export default InventoryPage;
