import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import AdminSidebar from "../pages/admin/AdminSidebar";
import { Menu, X } from "lucide-react";

const AdminLayout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  return (
    <div className="min-h-screen bg-background flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <div className="lg:hidden bg-card border-b border-border px-4 py-3 flex items-center justify-between sticky top-0 z-30">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-lg hover:bg-muted transition-colors"
        >
          {isMobileMenuOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
        <h1 className="text-lg font-semibold">Admin Panel</h1>
        <div className="w-9"></div>
      </div>

      {/* Sidebar Container */}
      <div
        className={`
        ${isMobileMenuOpen ? "fixed inset-0 z-40 flex" : "hidden"} 
        lg:block lg:sticky lg:top-0 lg:h-screen lg:w-auto
      `}
      >
        {/* Overlay - closes sidebar when clicked */}
        {isMobileMenuOpen && (
          <div
            className="fixed inset-0 bg-black/50 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        {/* Sidebar positioned properly */}
        <div className="relative z-50 lg:relative lg:z-auto">
          <AdminSidebar
            onMobileClose={() => setIsMobileMenuOpen(false)}
            isMobile={isMobileMenuOpen}
          />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:w-[calc(100%-16rem)]">
        <main className="flex-1 overflow-auto p-4 md:p-6">
          {/* Outlet for Admin Pages */}
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="border-t border-border p-4 lg:p-6">
          <Footer />
        </footer>
      </div>
    </div>
  );
};

export default AdminLayout;
