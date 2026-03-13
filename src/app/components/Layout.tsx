import { Outlet, Link, useLocation, useNavigate } from "react-router";
import { Sprout, LayoutDashboard, Store, FileText, Wheat, Package, User, LogOut } from "lucide-react";
import { Button } from "./ui/button";

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const userRole = localStorage.getItem("userRole") || "buyer";

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    navigate("/login");
  };

  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Marketplace", href: "/marketplace", icon: Store },
    ...(userRole === "farmer" 
      ? [{ name: "My Production", href: "/farmer/production", icon: Wheat }]
      : []
    ),
    { name: "Smart Agreements", href: "/agreement/new", icon: FileText },
    { name: "Orders", href: "/orders", icon: Package },
    { name: "Profile", href: "/profile", icon: User },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/dashboard" className="flex items-center gap-2">
              <Sprout className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold text-primary">NagaGuno</span>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link key={item.href} to={item.href}>
                    <Button
                      variant={isActive(item.href) ? "default" : "ghost"}
                      className={
                        isActive(item.href)
                          ? "bg-primary text-primary-foreground"
                          : "text-gray-600 hover:text-primary hover:bg-green-50"
                      }
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {item.name}
                    </Button>
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-3">
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-green-50 rounded-full">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-sm font-medium text-primary capitalize">{userRole}</span>
              </div>
              <Button variant="outline" size="sm" onClick={handleLogout} className="text-red-500 border-red-200 hover:bg-red-50 hover:text-red-600">
                  <LogOut className="w-4 h-4 mr-1" />
                  Logout
                </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <nav className="md:hidden bg-white border-b border-gray-200 overflow-x-auto">
        <div className="flex items-center gap-1 px-4 py-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} to={item.href}>
                <Button
                  variant={isActive(item.href) ? "default" : "ghost"}
                  size="sm"
                  className={
                    isActive(item.href)
                      ? "bg-primary text-primary-foreground"
                      : "text-gray-600"
                  }
                >
                  <Icon className="w-4 h-4" />
                </Button>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}