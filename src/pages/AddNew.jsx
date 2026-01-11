import { useState, useContext } from "react";
import { UserContext } from "../context/UserContext";

export default function AddNew() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const { addUser } = useContext(UserContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    addUser({ name, email, role: "User" });
    setName("");
    setEmail("");
    alert(`${name} added successfully!`);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Add New User</h1>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <div>
          <label className="block mb-1 font-semibold">Name</label>
          <input
            type="text"
            className="w-full p-2 border rounded"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Email</label>
          <input
            type="email"
            className="w-full p-2 border rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add User
        </button>
      </form>
    </div>
  );
}
