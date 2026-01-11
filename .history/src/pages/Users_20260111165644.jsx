import {
  Card,
  CardHeader,
  CardTitle,
  CardContent
} from "../components/ui/card"

export default function Users() {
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
              <tr className="border-b">
                <td className="py-2">Vivek</td>
                <td>vivek@gmail.com</td>
                <td>Admin</td>
              </tr>
              <tr className="border-b">
                <td className="py-2">Rahul</td>
                <td>rahul@gmail.com</td>
                <td>User</td>
              </tr>
              <tr>
                <td className="py-2">Ankit</td>
                <td>ankit@gmail.com</td>
                <td>User</td>
              </tr>
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
