import { Link, useForm } from "@inertiajs/react";
import { Users, UserPlus, Menu, LogOut } from "lucide-react";
import { useState } from "react";

export default function DashboardLayout({ children, auth }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { post } = useForm();

  const handleLogout = (e) => {
    e.preventDefault();
    post(route("logout"));
  };

  const userName = auth?.user?.name || auth?.user?.nama || "User";
  const initial = userName.charAt(0).toUpperCase();

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside
        className={`${isCollapsed ? "w-16" : "w-64"
          } bg-white border-r border-slate-200 transition-all duration-300 flex flex-col`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200">
          {!isCollapsed && (
            <h2 className="text-xl font-bold text-slate-800">Dashboard</h2>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <Menu size={20} className="text-slate-600" />
          </button>
        </div>

        {/* User Info */}
        <div className="flex items-center gap-3 p-4 border-b border-slate-200">
          <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
            {initial}
          </div>
          {!isCollapsed && (
            <span className="text-slate-800 font-semibold truncate">
              {userName}
            </span>
          )}
        </div>

        {/* Navigation */}
        <nav className="space-y-2 p-4 flex-1">
          <Link
            href="/pegawai"
            className="flex items-center gap-3 p-3 rounded-lg text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-all duration-200 group"
          >
            <Users
              size={20}
              className="text-slate-500 group-hover:text-slate-700"
            />
            {!isCollapsed && (
              <span className="font-medium">Daftar Pegawai</span>
            )}
          </Link>
          <Link
            href="/pegawai/create"
            className="flex items-center gap-3 p-3 rounded-lg text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-all duration-200 group"
          >
            <UserPlus
              size={20}
              className="text-slate-500 group-hover:text-slate-700"
            />
            {!isCollapsed && (
              <span className="font-medium">Tambah Pegawai</span>
            )}
          </Link>
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-slate-200">
          <form onSubmit={handleLogout}>
            <button
              type="submit"
              className="w-full flex items-center gap-3 p-3 rounded-lg text-red-600 hover:bg-red-50 hover:text-red-700 transition-all duration-200 group"
            >
              <LogOut
                size={20}
                className="text-red-400 group-hover:text-red-600"
              />
              {!isCollapsed && <span className="font-medium">Logout</span>}
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
