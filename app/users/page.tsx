// No "use client" — this is a Server Component
// No useEffect — Next.js fetches directly on server

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: {
    name: string;
  };
}

// Direct async function — only possible in Server Components!
async function getUsers(): Promise<User[]> {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  const users = await response.json();
  return users;
}

export default async function UsersPage() {
  // Directly await data — no useEffect, no useState!
  const users = await getUsers();

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Users List 👥
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-xl font-bold text-blue-700">
              {user.name}
            </h2>
            <p className="text-gray-600 mt-1">
              📧 {user.email}
            </p>
            <p className="text-gray-600">
              📞 {user.phone}
            </p>
            <p className="text-gray-500 text-sm mt-2">
              🏢 {user.company.name}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}