import { useEffect, useState } from "react";
import { useRouter } from "next/router"; 
import { supabase } from "../lib/supabaseClient";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loginTime, setLoginTime] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push("/login");
      } else {
        setUser(user);
        setLoginTime(new Date().toLocaleString());
      }
    };
    fetchUser();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (!session) {
          setUser(null);
          router.push("/login");
        }
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [router]);

  const handleLogout = async () => {
    console.log("Logging out...");
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Logout error:", error.message);
    } else {
      setUser(null);
      router.push("/login");
    }
  };

  if (!user) return <p className="p-10">Loading...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-white to-green-100 flex flex-col items-center">
      {/* Header */}
      <div className="w-full bg-white shadow-md px-6 py-4 flex justify-between items-center sticky top-0 z-10">
        <h2 className="text-xl font-semibold text-green-700">Dashboard</h2>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-700 font-medium bg-gray-100 px-3 py-1 rounded-full">
            {user.email}
          </span>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white text-sm px-4 py-2 rounded-md shadow"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Card */}
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg mt-10 p-8">
        <h1 className="text-3xl font-bold text-center text-green-700 mb-4">
          Welcome!
        </h1>
        <p className="text-center text-gray-700 mb-2">
          <span className="font-medium">Email:</span> {user.email}
        </p>
        <p className="text-center text-gray-700">
          <span className="font-medium">Logged in at:</span> {loginTime}
        </p>
      </div>
    </div>
  );
}
