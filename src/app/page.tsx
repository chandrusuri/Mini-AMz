// src/app/page.tsx
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import Link from "next/link";

export default function Home() {
  const featured = products.slice(0, 4);

  return (
    <main className="bg-white text-black min-h-screen">
      <header className="flex justify-between items-center py-4 px-8 border-b">
        <div className="text-2xl font-bold">Tech Deals</div>
        <nav className="flex gap-8">
          <Link href="/">Home</Link>
          <Link href="/categories">Categories</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="flex gap-4 items-center">
          <form action="/search" method="get" className="relative">
            <input name="q" placeholder="Search..." className="border rounded-full pl-8 pr-4 py-1 w-56" />
            <span className="absolute left-3 top-1">🔍</span>
          </form>
          <button className="text-2xl">🛒</button>
        </div>
      </header>

      {/* Hero */}
      <section className="flex flex-col md:flex-row items-center justify-center px-8 py-16">
        <div className="max-w-lg">
          <h1 className="text-5xl font-extrabold mb-4">TECH DEALS ALERT!!!!</h1>
          <p className="text-lg font-semibold mb-2">Branded Products – 50% to 70% OFF!</p>
          <p className="mb-6">Amazon Returned / Damaged Box Items</p>
          <a href="#products" className="border border-black px-6 py-2 rounded hover:bg-black hover:text-white transition">Shop Now</a>
        </div>
        <div className="mt-8 md:mt-10 w-1/3">
          <img src="/moudeandkey3.webp" alt="hero" className="object-contain w-full" />
        </div>
      </section>

      {/* Categories preview */}
      <section className="px-8 pb-16">
        <h2 className="text-2xl font-bold mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {/* hard-coded preview; link to category pages */}
          <Link href="/category/mechanical-keyboards">
            <div className="p-4 bg-white rounded-xl shadow-sm flex flex-col items-center">
              <img src="/key1.jpg" className="h-24 object-contain mb-3" />
              <div>Mechanical Keyboards</div>
            </div>
          </Link>
          <Link href="/category/wireless-mice">
            <div className="p-4 bg-white rounded-xl shadow-sm flex flex-col items-center">
              <img src="/mouse1.webp" className="h-24 object-contain mb-3" />
              <div>Wireless Mice</div>
            </div>
          </Link>
          <Link href="/category/headphones">
            <div className="p-4 bg-white rounded-xl shadow-sm flex flex-col items-center">
              <img src="/Zebronics_Jet.jpg" className="h-24 object-contain mb-3" />
              <div>Headphones & Headsets</div>
            </div>
          </Link>
          <Link href="/category/gaming-keyboards">
            <div className="p-4 bg-white rounded-xl shadow-sm flex flex-col items-center">
              <img src="/Kreo_Swarm.jpg" className="h-24 object-contain mb-3" />
              <div>Gaming Keyboards</div>
            </div>
          </Link>
        </div>
      </section>

      
    </main>
  );
}
