import { LayoutDashboard, Users, Settings } from "lucide-react"

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-4">
      <h1 className="text-xl font-bold mb-6">Admin Panel</h1>

      <nav className="space-y-4">
        <div className="flex items-center gap-3 cursor-pointer hover:text-gray-300">
          <LayoutDashboard size={18} /> Dashboard
        </div>
        <div className="flex items-center gap-3 cursor-pointer hover:text-gray-300">
          <Users size={18} /> Users
        </div>
        <div className="flex items-center gap-3 cursor-pointer hover:text-gray-300">
          <Settings size={18} /> Settings
        </div>
      </nav>
    </aside>
  )
}
