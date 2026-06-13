// This page works for ANY url like:
// localhost:3000/user/kamal
// localhost:3000/user/john
// localhost:3000/user/123

interface PageProps {
    params: Promise<{ id: string }>;
}

// This simulates a slow database call
async function getUser(id: string) {
    await new Promise((resolve) => setTimeout(resolve, 3000)); // 3 second delay
    return { name: id, role: "Full Stack AI Engineer", city: "Chennai" };
}

// This simulates a error
// async function getUserErrorId(id: string) {
//   await new Promise((resolve) => setTimeout(resolve, 1000));
//   // Simulate an error
//   throw new Error(`User "${id}" not found in database!`);
// }

export default async function UserPage({ params }: PageProps) {
    const { id } = await params;
    const user = await getUser(id);
    // const userErrorId = await getUserErrorId(id);

    return (
        <main className="flex flex-col items-center justify-center min-h-screen bg-yellow-50">
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
                <h1 className="text-4xl font-bold text-yellow-700 mb-4">
                    User Profile 👤
                </h1>
                <p className="text-2xl text-gray-700">
                    Welcome, <span className="font-bold text-yellow-600">{id}</span>!
                </p>
                <p className="text-gray-500 mt-2">
                    This page works for any user ID in the URL
                </p>
                <p>---------x----------x--------</p>
                <p className="text-2xl text-gray-700">
                    Name: <span className="font-bold text-yellow-600">{user.name}</span>
                </p>
                <p className="text-lg text-gray-600 mt-2">
                    Role: {user.role}
                </p>
                <p className="text-lg text-gray-600 mt-1">
                    City: {user.city}
                </p>
            </div>
        </main>
    );
}
