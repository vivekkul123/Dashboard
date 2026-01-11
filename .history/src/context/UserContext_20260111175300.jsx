import { createContext, useState } from "react";

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [users, setUsers] = useState([
    { name: "Vivek", email: "vivek@gmail.com", role: "Admin" },
    { name: "Rahul", email: "rahul@gmail.com", role: "User" },
    { name: "Ankit", email: "ankit@gmail.com", role: "User" },
  ]);

  const addUser = (user) => {
    setUsers([...users, user]);
  };

  return (
    <UserContext.Provider value={{ users, addUser }}>
      {children}
    </UserContext.Provider>
  );
}
