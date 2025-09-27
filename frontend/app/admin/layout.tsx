import ProtectedRoute from "@/components/ProtectedRoute";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/AdminSidebar";
import Header from "@/components/Header";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute requiredRole="admin">
      <SidebarProvider>
        <AdminSidebar />
        <main className="w-full">
          {/* <SidebarTrigger /> */}
          <Header />
          {children}
        </main>
      </SidebarProvider>
    </ProtectedRoute>
  );
}
