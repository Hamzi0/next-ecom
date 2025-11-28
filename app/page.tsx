// app/page.tsx
import { products } from '@/lib/data';
import ProductCard from '@/components/product-card';
import Cart from '@/components/cart';
import AddProductForm from '@/components/add-product-form';

export default function Home() {
  return (
    <main className="container mx-auto px-4 md:px-8">
      {/* Introduction Banner */}
      <div className="text-center mb-12 py-10 rounded-xl bg-indigo-50 border border-indigo-200 shadow-inner">
        <h2 className="text-4xl font-extrabold text-indigo-900 tracking-tight">
          Inventory & Sales Dashboard
        </h2>
        <p className="mt-2 text-lg text-indigo-600">
          Manage products and process orders instantly with Next.js Server Actions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        {/* Main Content Area (Product Listing & Add Form) */}
        <div className="lg:col-span-3 space-y-10">
          {/* Add New Product Section - Give it a dedicated look */}
          <section className="bg-white p-8 rounded-2xl shadow-xl border border-emerald-100">
             <AddProductForm /> {/* Reusing the form, but giving it better context */}
          </section>

          {/* Product Listing Section */}
          <section>
            <h3 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-2">📦 Product Catalog</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar Cart */}
        <aside className="lg:col-span-1">
          <Cart />
        </aside>
      </div>
    </main>
  );
}