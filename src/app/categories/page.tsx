// src/app/categories/page.tsx
import Link from "next/link";
import { products } from "../../data/products";

const uniqueCategories = Array.from(new Set(products.map((p) => p.category)));

export default function CategoriesPage() {
  return (
    <main className="p-8 min-h-screen mx-auto bg-white">
      <h1 className="text-2xl font-bold mb-6 text-black">Categories</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {uniqueCategories.map((cat) => (
          <Link key={cat} href={`/category/${cat}`}>
            <div className="p-6 bg-white border border-black rounded-lg shadow hover:shadow-md">
              <div className="font-medium text-black">{cat.replace(/-/g, ' ')}</div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
