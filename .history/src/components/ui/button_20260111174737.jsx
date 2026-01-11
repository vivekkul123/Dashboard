import { useNavigate } from "react-router-dom";

export function Button({ children, className, ...props }) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/add-new")}
      className={`bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 mb-4 ${className || ""}`}
      {...props}
    >
      {children || "+ Add New"}
    </button>
  );
}
