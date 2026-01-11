export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-4">
      <h2 className="text-xl font-bold mb-6">Admin Panel</h2>

      <ul className="space-y-4">
        <li className="hover:bg-gray-800 p-2 rounded cursor-pointer">
          Dashboard
        </li>
        <li className="hover:bg-gray-800 p-2 rounded cursor-pointer">
          Users
        </li>
        <li className="hover:bg-gray-800 p-2 rounded cursor-pointer">
          Settings
        </li>
      </ul>
    </aside>
  );
}
