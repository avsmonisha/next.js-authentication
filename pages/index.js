export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-indigo-100 via-white to-pink-100 p-10">
      <h1 className="text-6xl font-extrabold mb-6 text-indigo-700">
        Welcome to MyWebApp
      </h1>
      <p className="text-lg mb-10 text-gray-600 text-center max-w-2xl">
        A modern authentication demo built with <span className="font-semibold">Next.js</span> and{" "}
        <span className="font-semibold">Supabase</span>. Sign up or log in to access your
        personalized dashboard.
      </p>
      <div className="space-x-6">
        <a
          href="/signup"
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium shadow-lg transition"
        >
          Get Started
        </a>
        <a
          href="/login"
          className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-lg font-medium shadow-lg transition"
        >
          Login
        </a>
      </div>
    </div>
  );
}

