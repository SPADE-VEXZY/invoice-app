"use client"

import AuthLayout from "@/components/AuthLayout"
import BreadCrumb from "@/components/BreadCrumb"
import InventoryCreateForm from "../components/InventoryCreateSection"

const InventoryCreatePage = () => {
  return (
    <AuthLayout className="m-5">
        <BreadCrumb Links={[{name: "Inventory Module", href: "/dashboard/inventory"}]} currentPage="Inventory Create"/>
        <InventoryCreateForm/>
    </AuthLayout>
  )
}

export default InventoryCreatePage