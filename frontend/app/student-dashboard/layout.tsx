import { UserSidebar } from "@/components/UserSidebar";
import Header from "@/components/Header";
import ProtectedRoute from "@/components/ProtectedRoute";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute requiredRole="student">
      <SidebarProvider>
        <UserSidebar />
        <main className="w-full">
          {/* <SidebarTrigger /> */}
          <Header />
          {children}
        </main>
      </SidebarProvider>
    </ProtectedRoute>
  );
}
