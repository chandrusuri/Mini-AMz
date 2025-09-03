// src/components/ProductCard.tsx
"use client";
import Link from "next/link";
import Image from "next/image";
import { Product } from "../data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`} className="block">
      <div className="ml-10 bg-white rounded-xl border-2 border-black shadow-sm hover:shadow-md p-4 flex flex-col items-center text-center ">
        <div className="w-full h-28 relative mb-3">
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 150px, 250px"
            className="object-contain"
          />
        </div>
        <div className="text-sm font-medium text-black">{product.title}</div>
        <div className="text-base font-semibold mt-1 text-black">
          {product.currency ?? "₹"}{product.price}
        </div>
        <div className="text-xs  text-black">{product.condition}</div>

      </div>
    </Link>
  );
}
