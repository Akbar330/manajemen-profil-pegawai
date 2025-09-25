import { Link, useForm } from "@inertiajs/react";
import { Users, UserPlus, Menu, LogOut, Home, Settings, Bell, X } from "lucide-react";
import { useState } from "react";



export default function DashboardLayout({ children, auth, notifications, status, mustVerifyEmail}) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { post } = useForm();

  const handleLogout = (e) => {
    e.preventDefault();
    post(route("logout"));
  };

  const userName = auth?.user?.name || auth?.user?.nama || "User";
    const userEmail = auth?.user?.email || "";
  const initial = userName.charAt(0).toUpperCase();

  const navigationItems = [
    {
      href: "/pegawai",
      icon: Home,
      label: "Dashboard",
      isActive: window.location.pathname === "/pegawai"
    },

    {
      href: "/pegawai/create",
      icon: UserPlus,
      label: "Tambah Pegawai",
      isActive: window.location.pathname === "/pegawai/create"
    }
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`${isCollapsed ? "w-20" : "w-72"
          } bg-white/80 backdrop-blur-lg border-r border-slate-200/50 transition-all duration-300 flex flex-col shadow-xl
        ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"} 
        lg:translate-x-0 fixed lg:sticky top-0 h-screen z-50`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200/50">
          {!isCollapsed && (
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-lg">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-800">HRM System</h2>
                <p className="text-sm text-slate-500">Manajemen Pegawai</p>
              </div>
            </div>
          )}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden lg:flex p-2 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <Menu size={20} className="text-slate-600" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <X size={20} className="text-slate-600" />
            </button>
          </div>
        </div>

        {/* User Profile */}
        <div className="p-6 border-b border-slate-200/50">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                {initial}
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 border-2 border-white rounded-full"></div>
            </div>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-slate-800 font-semibold truncate">{userName}</p>
                <p className="text-sm text-slate-500">Administrator</p>
              </div>
            )}
          </div>

          {!isCollapsed && (
            <div className="mt-4 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">Status</span>
                <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                  Online
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-6 space-y-2">
          <div className="mb-4">
            {!isCollapsed && (
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                Menu Utama
              </p>
            )}
            {navigationItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <Link
                  key={index}
                  href={item.href}
                  className={`flex items-center gap-3 p-3 rounded-xl font-medium transition-all duration-200 group relative overflow-hidden ${item.isActive
                      ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg transform scale-[1.02]"
                      : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                >
                  <Icon
                    size={20}
                    className={`${item.isActive
                        ? "text-white"
                        : "text-slate-500 group-hover:text-slate-700"
                      } transition-colors`}
                  />
                  {!isCollapsed && (
                    <>
                      <span className="font-medium">{item.label}</span>
                      {item.isActive && (
                        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Quick Actions */}
          {!isCollapsed && (
            <div className="mt-8">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                Quick Actions
              </p>
              <div className="space-y-2">
                <Link
                  href={route("profile.edit")}
                  className="w-full flex items-center gap-3 p-3 rounded-xl text-slate-700 hover:bg-slate-100 transition-all duration-200 group"
                >
                  <Settings size={20} className="text-slate-500 group-hover:text-slate-700" />
                  <span className="font-medium">Pengaturan</span>
                </Link>

                <form onSubmit={handleLogout}>
                  <button
                    type="submit"
                    className={`w-full flex items-center gap-3 p-3 rounded-xl font-medium transition-all duration-200 group hover:bg-red-50 hover:border-red-200 border border-transparent ${isCollapsed ? "justify-center" : ""
                      }`}
                  >
                    <LogOut
                      size={20}
                      className="text-red-400 group-hover:text-red-600 transition-colors"
                    />
                    {!isCollapsed && (
                      <span className="text-red-600 group-hover:text-red-700 font-medium">
                        Logout
                      </span>
                    )}
                  </button>
                </form>
              </div>
            </div>
          )}
        </nav>
      </aside>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-30 p-3 bg-white rounded-xl shadow-lg border border-slate-200"
      >
        <Menu size={20} className="text-slate-600" />
      </button>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="lg:ml-0 ml-0">
          {children}
        </div>
      </main>
    </div>
  );
}