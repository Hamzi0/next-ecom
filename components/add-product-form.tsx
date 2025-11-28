// components/add-product-form.tsx
'use client'; 

import { useFormStatus } from 'react-dom';
import { addNewProduct } from '@/lib/actions';
import { useRef, useState } from 'react';

// Nested Button Component
function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      aria-disabled={pending}
      disabled={pending}
      className="w-full bg-emerald-600 text-white py-3 px-6 rounded-lg font-semibold shadow-md hover:bg-emerald-700 transition duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
    >
      {pending ? 'Adding Product...' : 'Create New Product'}
    </button>
  );
}

export default function AddProductForm() {
  const ref = useRef<HTMLFormElement>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (formData: FormData) => {
    setMessage(null);
    const result = await addNewProduct(formData);
    
    if (result.success) {
      setMessage({ type: 'success', text: result.message });
      ref.current?.reset();
    } else {
      setMessage({ type: 'error', text: result.message });
    }

    // Clear message after a short display time
    setTimeout(() => setMessage(null), 5000);
  };

  return (
    <div>
      <h3 className="text-3xl font-bold text-emerald-800 mb-6 border-b pb-2">➕ Add New Product</h3>
      <form ref={ref} action={handleSubmit} className="space-y-5">
        {/* Input fields... improved focus styles */}
        <div>
          <label htmlFor="name" className="block text-gray-700 text-sm font-medium mb-1">Product Name</label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 focus:ring-2 transition duration-150"
          />
        </div>
        <div>
          <label htmlFor="description" className="block text-gray-700 text-sm font-medium mb-1">Description</label>
          <textarea
            id="description"
            name="description"
            rows={2}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 focus:ring-2 transition duration-150"
          ></textarea>
        </div>
        <div>
          <label htmlFor="price" className="block text-gray-700 text-sm font-medium mb-1">Price ($)</label>
          <input
            type="number"
            id="price"
            name="price"
            step="0.01"
            min="0.01"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 focus:ring-2 transition duration-150"
          />
        </div>
        
        {/* Submit Button */}
        <SubmitButton />

        {/* Message Display */}
        {message && (
          <div className={`p-3 rounded-lg text-center font-medium ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {message.text}
          </div>
        )}
      </form>
    </div>
  );
}