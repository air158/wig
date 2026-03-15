"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Scissors,
  BarChart3,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

const sidebarItems = [
  { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/admin/wigs", icon: Scissors, label: "Wigs" },
  { href: "/admin/analytics", icon: BarChart3, label: "Analytics" },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Don't show admin layout on login page
  const isLoginPage = pathname.includes("/admin/login");
  if (isLoginPage) return <>{children}</>;

  const locale = pathname.split("/")[1];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile sidebar toggle */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 bg-forest text-cream p-2 rounded-lg"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-forest text-cream transform transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="p-6">
          <Link href={`/${locale}`} className="text-2xl font-heading font-bold text-gold">
            Wig
          </Link>
          <p className="text-sage-light text-xs mt-1">Admin Panel</p>
        </div>

        <nav className="px-4 space-y-1">
          {sidebarItems.map((item) => {
            const fullHref = `/${locale}${item.href}`;
            const isActive =
              item.href === "/admin"
                ? pathname === fullHref
                : pathname.startsWith(fullHref);

            return (
              <Link
                key={item.href}
                href={fullHref}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-forest-light text-gold"
                    : "text-sage-light hover:bg-forest-light hover:text-cream"
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <Link
            href={`/${locale}`}
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-sage-light hover:bg-forest-light hover:text-cream transition-colors"
          >
            <LogOut size={18} />
            Back to Site
          </Link>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 min-h-screen lg:ml-0">
        <div className="p-4 md:p-8 pt-16 lg:pt-8">{children}</div>
      </div>
    </div>
  );
}
