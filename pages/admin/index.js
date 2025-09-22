import { useEffect, useState } from "react";
import { useRouter } from "next/router";

export default function AdminDashboard() {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [loginTime, setLoginTime] = useState(null);

  useEffect(() => {
    const admin = localStorage.getItem("isAdmin");
    if (admin === "true") {
      setIsAuthorized(true);
      const time = localStorage.getItem("adminLoginTime");
      setLoginTime(time);
    } else {
      router.push("/admin/login");
    }
  }, [router]);

  if (!isAuthorized) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        Checking authorization...
      </div>
    );
  }

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    localStorage.removeItem("adminLoginTime");
    router.push("/admin/login");
  };

  const handleEdit = () => alert("Edit user: avsmonisha@gmail.com");
  const handleView = () => alert("View user: avsmonisha@gmail.com");
  const handleDelete = () => {
    if (confirm("Are you sure you want to delete avsmonisha@gmail.com?")) {
      alert("User deleted!");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white min-h-screen p-5">
        <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>
        <ul>
          <li className="mb-3 hover:text-gray-300 cursor-pointer">Dashboard</li>
          <li className="mb-3 hover:text-gray-300 cursor-pointer">Users</li>
          <li className="mb-3 hover:text-gray-300 cursor-pointer">Projects</li>
        </ul>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-10">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-bold">Dashboard</h1>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Logout
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white shadow rounded p-5">
            <h2 className="text-xl font-semibold">Users</h2>
            <p className="text-3xl mt-2">1</p>
          </div>
          <div className="bg-white shadow rounded p-5">
            <h2 className="text-xl font-semibold">Revenue</h2>
            <p className="text-3xl mt-2">$4,500</p>
          </div>
          <div className="bg-white shadow rounded p-5">
            <h2 className="text-xl font-semibold">Projects</h2>
            <p className="text-3xl mt-2">18</p>
          </div>
        </div>

        {/* User Table */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-4">Users</h2>
          <table className="w-full bg-white shadow rounded">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Role</th>
                <th className="p-3 text-left">Login Time</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-gray-50">
                <td className="p-3">avsmonisha@gmail.com</td>
                <td className="p-3">user</td>
                <td className="p-3">{loginTime || "N/A"}</td>
                <td className="p-3 space-x-2">
                  <button
                    onClick={handleEdit}
                    className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={handleView}
                    className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                  >
                    View
                  </button>
                  <button
                    onClick={handleDelete}
                    className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
