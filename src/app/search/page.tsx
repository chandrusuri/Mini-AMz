// src/app/search/page.tsx
import { products } from "../../data/products";
import ProductCard from "../../components/ProductCard";

type Props = { searchParams?: { q?: string } };

export default function SearchPage({ searchParams }: Props) {
  const q = (searchParams?.q ?? "").trim().toLowerCase();
  const results = q
    ? products.filter((p) => p.title.toLowerCase().includes(q) || (p.brand ?? '').toLowerCase().includes(q))
    : [];

  return (
    <main className="p-8 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Search results for: "{q}"</h1>
      {q === "" ? <div className="text-gray-600">Type a query in the search box</div> : null}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
        {results.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
      {q !== "" && results.length === 0 && <div className="mt-6">No results found</div>}
    </main>
  );
}
