import { Button } from "../components/ui/button";

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <button
        onClick={() => navigate("/add-new")}
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 mb-4"
      >
        + Add New
      </button>

      <Button>Add New</Button>
    </div>
  );
}
