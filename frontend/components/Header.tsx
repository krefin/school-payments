"use client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
  const router = useRouter();
  const { token, role, logout } = useAuth();

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-gray-900">
              School Payment System
            </h1>
          </div>
          <nav className="flex space-x-4">
            {!token ? (
              <Button onClick={() => router.push("/login")}>Login</Button>
            ) : (
              <>
                {role === "student" && (
                  <Button
                    variant="outline"
                    onClick={() => router.push("/student-dashboard")}
                  >
                    Dashboard
                  </Button>
                )}
                {role === "admin" && (
                  <Button
                    variant="outline"
                    onClick={() => router.push("/admin")}
                  >
                    Admin Dashboard
                  </Button>
                )}
                <Button variant="outline" onClick={logout}>
                  Logout
                </Button>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
