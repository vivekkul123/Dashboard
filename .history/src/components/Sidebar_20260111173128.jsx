import { NavLink } from "react-router-dom";
// import { LayoutDashboard, Users, Settings } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-4">
      <h2 className="text-xl font-bold mb-6">Admin Panel</h2>

      <nav className="space-y-3">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex items-center gap-3 p-2 rounded ${
              isActive ? "bg-gray-800" : "hover:bg-gray-800"
            }`
          }
        >
          {/* <LayoutDashboard size={20} /> */}
          Dashboard
        </NavLink>

        <NavLink
          to="/users"
          className={({ isActive }) =>
            `flex items-center gap-3 p-2 rounded ${
              isActive ? "bg-gray-800" : "hover:bg-gray-800"
            }`
          }
        >
          {/* <Users size={20} /> */}
          Users
        </NavLink>

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 p-2 rounded ${
              isActive ? "bg-gray-800" : "hover:bg-gray-800"
            }`
          }
        >
          {/* <Settings size={20} /> */}
          Settings
        </NavLink>
      </nav>
    </aside>
  );
}
