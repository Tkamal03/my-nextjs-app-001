interface PageProps {
  params: Promise<{ category: string; slug: string }>;
}

export default async function BlogPage({ params }: PageProps) {
  const { category, slug } = await params;

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-pink-50">
      <div className="bg-white p-8 rounded-xl shadow-md text-center max-w-lg">
        <span className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-sm font-bold">
          {category}
        </span>
        <h1 className="text-3xl font-bold text-gray-800 mt-4 mb-2">
          {slug}
        </h1>
        <p className="text-gray-500">
          Category: <strong>{category}</strong> | Slug: <strong>{slug}</strong>
        </p>
      </div>
    </main>
  );
}
// localhost:3000/blog/technology/nextjs-routing
// localhost:3000/blog/cooking/biryani-recipe
// localhost:3000/blog/sports/cricket-ipl
