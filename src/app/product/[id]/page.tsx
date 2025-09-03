// src/app/product/[id]/page.tsx
import { products } from "../../../data/products";
import Image from "next/image";
import Link from "next/link";

type Props = { params: { id: string } };

export default function ProductPage({ params }: Props) {
  const product = products.find((p) => p.id === params.id);
  if (!product) return <div className="p-8">Product not found</div>;

  return (
    <div className="bg-white min-h-screen">
    <div className="max-w-6xl mx-auto p-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left: gallery */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-lg p-4">
            <Image src={product.images[0]} alt={product.title} width={700} height={500} className="object-contain" />
            {/* thumbnails */}
            <div className="flex gap-2 mt-4">
              {product.images.map((img, i) => (
                <div key={i} className=" w-20 h-20 relative border rounded">
                  <Image src={img} alt={product.title + i} fill className="object-contain" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Center: details */}
        <div className="md:col-span-1">
          <h1 className="text-2xl font-semibold text-black">{product.title}</h1>
          <div className="flex items-center gap-4 mt-2">
            <div className="text-3xl font-bold text-black">{product.currency ?? '₹'}{product.price}</div>
            <div className="text-sm line-through text-black">₹{product.mrp}</div>
            <div className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">{product.condition}</div>
          </div>

          <p className="mt-4 text-black">{product.description}</p>

          <ul className="mt-4 list-disc ml-5 text-sm text-black">
            {product.features?.map((f, i) => <li key={i}>{f}</li>)}
          </ul>

          <div className="mt-6">
            <Link href="#" className="inline-block bg-orange-500 px-6 py-2 rounded text-white font-medium mr-3">Buy Now</Link>
            <button className="inline-block border bg-yellow-500  px-4 py-2 rounded text-black">Add to Cart</button>
          </div>
        </div>

        {/* Right: buy info box */}
        <aside className="md:col-span-1">
          <div className="p-4 bg-white rounded-lg shadow">
            <div className="text-lg font-semibold text-black">{product.currency}{product.price}</div>
            <div className="text-sm text-black">Inclusive of taxes</div>
            <div className="mt-4 text-black">
              <label className="block text-sm text-black">Quantity</label>
              <select className="w-full border rounded p-2 mt-1 text-black">
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
                <option>5</option>
                <option>6</option>
                <option>7</option>
                <option>8</option>
                <option>9</option>
                <option>10</option>
                <option>11</option>
                <option>12</option>
              </select>
            </div>
            <div className="mt-4 flex flex-col gap-2">
              <button className="bg-yellow-500 text-black py-2 rounded">Add to Cart</button>
              <button className="bg-orange-500 text-white py-2 rounded">Buy Now</button>
            </div>
            <div className="mt-4 text-sm text-green-600">In stock: {product.stock}</div>
          </div>
        </aside>
      </div>
    </div>
    </div>
  );
}
