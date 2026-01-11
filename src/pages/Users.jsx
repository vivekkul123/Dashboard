import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";

export default function Users() {
  const { users } = useContext(UserContext);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Users</h1>

      <Card>
        <CardHeader>
          <CardTitle>User List</CardTitle>
        </CardHeader>

        <CardContent>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b">
                <th className="py-2">Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user, index) => (
                <tr key={index} className="border-b">
                  <td className="py-2">{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
