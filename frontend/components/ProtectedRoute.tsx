"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole: string;
}

export default function ProtectedRoute({
  children,
  requiredRole,
}: ProtectedRouteProps) {
  const { token, role, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return; // Wait for loading to complete

    if (!token) {
      router.push("/login");
      return;
    }

    if (role !== requiredRole) {
      router.push("/login");
      return;
    }
  }, [token, role, isLoading, router, requiredRole]);

  // Show loading while checking authentication
  if (isLoading) {
    return <div>Loading...</div>;
  }

  // Only redirect if we're sure the user is not authenticated
  if (!token || role !== requiredRole) {
    return <div>Redirecting...</div>;
  }

  return <>{children}</>;
}
