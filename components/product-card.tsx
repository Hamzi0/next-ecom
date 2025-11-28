// components/product-card.tsx
'use client'; 

import { Product } from '@/lib/data';
import { addToCart } from '@/lib/actions';
import { useFormStatus } from 'react-dom';
import { formatCurrency } from '@/lib/utils';

// Nested Button Component
function AddToCartButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      aria-disabled={pending}
      disabled={pending}
      className="w-full bg-indigo-600 text-white py-2.5 px-6 rounded-lg font-semibold shadow-md hover:bg-indigo-700 transition duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
    >
      {pending ? (
        <>
          {/* Spinner SVG */}
          <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Adding...
        </>
      ) : (
        'Add to Cart'
      )}
    </button>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-lg border border-gray-100 flex flex-col justify-between hover:shadow-xl transition-shadow duration-300 transform hover:scale-[1.02]">
      <div className="space-y-2">
        <h3 className="text-xl font-bold text-gray-900">{product.name}</h3>
        <p className="text-gray-500 mb-3 text-sm h-10 overflow-hidden">{product.description}</p>
        <p className="text-3xl font-extrabold text-indigo-700 pt-2">{formatCurrency(product.price)}</p>
      </div>

      <div className="mt-5">
        <form action={addToCart}>
          <input type="hidden" name="productId" value={product.id} />
          <AddToCartButton />
        </form>
      </div>
    </div>
  );
}