import type { Product } from '../types/Product';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  return (
    <div className=" rounded-lg shadow-sm overflow-hidden flex flex-col">
      <img
        src={product.image}
        alt={product.name}
        className="h-[200px] w-full object-cover"
      />
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-semibold text-lg">{product.name}</h3>
        <p className="text-sm text-gray-500 flex-1">{product.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <div className="text-lg font-bold">${product.price.toFixed(2)}</div>
          <button
            onClick={() => addToCart(product)}
            className="px-16 py-2 rounded bg-[#f97316] text-white text-sm hover:bg-[#d95d00]"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
