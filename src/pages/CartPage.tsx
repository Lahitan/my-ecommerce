import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { cart, removeFromCart, setQuantity, clearCart } = useCart();
  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  if (!cart.length)
    return (
      <main className="max-w-4xl mx-auto p-4 text-center">
        Your cart is empty
      </main>
    );

  return (
    <main className="max-w-4xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Cart</h2>
      {cart.map((item) => (
        <div
          key={item.id}
          className="flex items-center space-x-4 border p-3 rounded mb-3"
        >
          <img
            src={item.image}
            alt={item.name}
            className="w-20 h-20 object-cover rounded"
          />
          <div className="flex-1">
            <div className="font-semibold">{item.name}</div>
            <div className="text-sm text-gray-500">
              ${item.price.toFixed(2)}
            </div>
            <div className="mt-2 flex items-center space-x-2">
              <button
                onClick={() =>
                  setQuantity(item.id, Math.max(1, item.quantity - 1))
                }
                className="px-2 border rounded"
              >
                -
              </button>
              <input
                type="number"
                value={item.quantity}
                onChange={(e) =>
                  setQuantity(item.id, Math.max(1, Number(e.target.value) || 1))
                }
                className="w-14 text-center border rounded"
              />
              <button
                onClick={() => setQuantity(item.id, item.quantity + 1)}
                className="px-2 border rounded"
              >
                +
              </button>
            </div>
          </div>
          <div className="text-right">
            <div className="font-semibold">
              ${(item.price * item.quantity).toFixed(2)}
            </div>
            <button
              onClick={() => removeFromCart(item.id)}
              className="mt-2 text-sm text-red-600"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
      <div className="mt-6 p-4 border rounded flex justify-between">
        <div>
          <div className="text-sm text-gray-500">Subtotal</div>
          <div className="text-xl font-bold">${subtotal.toFixed(2)}</div>
        </div>
        <div className="space-x-2">
          <button onClick={clearCart} className="px-4 py-2 border rounded">
            Clear
          </button>
          <button className="px-4 py-2 bg-green-600 text-white rounded">
            Checkout
          </button>
        </div>
      </div>
    </main>
  );
}
