// src/app/category/[slug]/page.tsx
import { products } from "../../../data/products";
import ProductCard from "../../../components/ProductCard";

type Props = { params: { slug: string } };

export default function CategoryPage({ params }: Props) {
  const list = products.filter((p) => p.category === params.slug);
  if (list.length === 0) return <div className="p-8">No products in this category</div>;

  return (
    <main className="w-full min-h-screen bg-gray-100">
      <h1 className="text-2xl font-bold mb-6">{params.slug.replace(/-/g,' ')}</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {list.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </main>
  );
}
