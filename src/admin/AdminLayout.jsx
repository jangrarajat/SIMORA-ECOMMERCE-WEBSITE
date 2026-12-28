import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Package, ShoppingCart, Users, Ticket, BarChart3, LogOut, Store } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const NAV = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { to: "/admin/customers", label: "Customers", icon: Users },
  { to: "/admin/coupons", label: "Coupons", icon: Ticket },
  { to: "/admin/reports", label: "Reports", icon: BarChart3 },
];

export default function AdminLayout({ children }) {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();

  return (
    <div className="flex min-h-screen bg-canvas">
      <aside className="fixed inset-y-0 left-0 w-64 border-r border-ink/10 bg-canvas">
        <div className="border-b border-ink/10 px-6 py-6">
          <p className="font-serif text-xl tracking-[0.3em]">VELORA</p>
          <p className="mt-1 text-[0.65rem] uppercase tracking-wide text-muted">Admin</p>
        </div>
        <nav className="p-3">
          {NAV.map(({ to, label, icon: Icon, end }) => {
            const active = end ? pathname === to : pathname.startsWith(to);
            return (
              <Link
                key={to}
                to={to}
                className={`mb-1 flex items-center gap-3 px-3 py-2.5 text-sm transition-colors ${active ? "bg-ink text-canvas" : "text-ink hover:bg-ink/5"}`}
              >
                <Icon size={16} />
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 border-t border-ink/10 p-3">
          <Link to="/" className="mb-1 flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-ink/5">
            <Store size={16} /> View Store
          </Link>
          <button onClick={logout} className="flex w-full items-center gap-3 px-3 py-2.5 text-sm hover:bg-ink/5">
            <LogOut size={16} /> Sign out
          </button>
        </div>
      </aside>

      <div className="ml-64 flex-1">
        <header className="flex items-center justify-between border-b border-ink/10 px-8 py-4">
          <p className="text-sm text-muted">Signed in as {user?.email}</p>
          <p className="text-xs text-muted">VELORA Admin Console</p>
        </header>
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}