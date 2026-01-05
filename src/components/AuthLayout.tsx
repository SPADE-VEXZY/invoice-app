"use client";

import useTokenStore from "@/stores/useAccountStore";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

type AuthLayoutProps = {
  children: React.ReactNode;
  className?: string;
};

const AuthLayout = ({ children, className }: AuthLayoutProps) => {
  const router = useRouter();

  const token = useTokenStore.getState().token;

  useEffect(() => {
    if (!token) {
      router.push("/login");
    }
  });

  return <main className={className}>{children}</main>;
};

export default AuthLayout;
