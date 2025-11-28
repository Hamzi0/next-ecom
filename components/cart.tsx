// components/cart.tsx
import { getCart, removeFromCart } from '@/lib/actions';
import { formatCurrency } from '@/lib/utils';

export default async function Cart() {
  const cartItems = await getCart();

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl border border-indigo-100 h-fit sticky top-24">
      <h3 className="text-2xl font-bold text-indigo-800 mb-5 border-b pb-3 text-center">🛒 Your Shopping Cart</h3>
      
      {cartItems.length === 0 ? (
        <p className="text-gray-600 text-center italic py-4">Your cart is empty.</p>
      ) : (
        <>
          <ul className="space-y-3 divide-y divide-gray-100">
            {cartItems.map((item) => (
              <li key={item.productId} className="flex justify-between items-center py-3">
                <div className="flex-grow pr-2">
                  <p className="font-semibold text-gray-900 leading-snug">{item.name} <span className="text-xs text-gray-500 font-normal">(x{item.quantity})</span></p>
                  <p className="text-sm text-indigo-600">{formatCurrency(item.price)}</p>
                </div>
                {/* Action is bound to the fixed Server Action */}
                <form action={removeFromCart.bind(null, item.productId)}>
                  <button
                    type="submit"
                    className="text-red-500 hover:text-red-700 text-xs font-medium p-1 rounded transition-colors"
                    aria-label={`Remove ${item.name}`}
                  >
                    Remove
                  </button>
                </form>
              </li>
            ))}
          </ul>
          <div className="mt-6 pt-4 border-t-2 border-indigo-300 font-extrabold text-2xl flex justify-between items-center text-indigo-900">
            <span>TOTAL:</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </>
      )}
    </div>
  );
}