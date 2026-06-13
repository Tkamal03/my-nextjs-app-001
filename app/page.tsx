import Counter from "./components/Counter";

// This is a SERVER component - no "use client" needed
// It runs on the server, not in the browser

export default function HomePage() {
  // Imagine this data came from a database
  const user = {
    name: "Kamal",
    role: "Full Stack AI Engineer",
    location: "Chennai"
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-blue-50">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">
        Welcome, {user.name}! 👋
      </h1>
      <p className="text-xl text-gray-600">
        Role: {user.role}
      </p>
      <p className="text-lg text-gray-500 mt-2">
        Location: {user.location}
      </p>
      {/* Client Component used inside Server Component ✅ */}
      <Counter />
    </main>
  );
}
