"use client";

import AuthLayout from "../../../components/AuthLayout";
import DashboardSection from "../components/DashboardSection";

const DashboardPage = () => {
  return (
    <>
      <AuthLayout>
        <DashboardSection />
      </AuthLayout>
    </>
  );
};

export default DashboardPage;
