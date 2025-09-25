import product1 from '../assets/images/image-product-1.jpg';
import product1_thumb from '../assets/images/image-product-1-thumbnail.jpg';
import product2_thumb from '../assets/images/image-product-2-thumbnail.jpg';
import product3_thumb from '../assets/images/image-product-3-thumbnail.jpg';
import product4_thumb from '../assets/images/image-product-4-thumbnail.jpg';
import cart from '../assets/icons/icon-cart.svg';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function Home() {
  const [count, setCount] = useState(0);

  // 👇 get addToCart from CartContext
  const { addToCart } = useCart();

  const handleIncrement = () => setCount(count + 1);
  const handleDecrement = () => count > 0 && setCount(count - 1);

  const handleAddToCart = () => {
    if (count > 0) {
      addToCart({
        id: '1',
        name: 'Fall Limited Edition Sneakers',
        price: 125,
        description:
          "This low-profile sneakers are your perfect wear companion. Featuring a durable rubber outer sole, they'll withstand everything the weather can offer.",
        image: product1,
      });

      setCount(0); // reset after adding
    }
  };

  return (
    <main className="max-w-6xl mx-auto p-4">
      <div className="flex flex-col sm:flex-row gap-4 p-[20px]">
        {/* IMAGE + THUMBNAILS */}
        <div>
          <img
            src={product1}
            alt="product 1"
            className="w-full h-auto rounded-2xl mb-4"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div className="thumb">
              <img
                src={product1_thumb}
                alt="product 1 thumbnail"
                className="rounded-2xl"
              />
            </div>

            <div className="thumb">
              <img
                src={product2_thumb}
                alt="product 2 thumbnail"
                className="rounded-2xl"
              />
            </div>

            <div className="thumb">
              <img
                src={product3_thumb}
                alt="product 3 thumbnail"
                className="rounded-2xl "
              />
            </div>

            <div className="thumb">
              <img
                src={product4_thumb}
                alt="product 4 thumbnail"
                className="rounded-2xl"
              />
            </div>
          </div>
        </div>

        {/* DESCRIPTION */}
        <div className="flex flex-col items-start p-[30px]">
          <span className="uppercase font-bold text-gray-500">
            Sneaker Company
          </span>
          <h2 className="text-4xl font-bold mt-[10px] mb-[30px]">
            Fall Limited Edition <br /> Sneakers
          </h2>
          <p className="text-gray-400 mb-8">
            This low-profile sneakers are your perfect wear companion. Featuring
            a durable rubber outer sole, they'll withstand everything the
            weather can offer.
          </p>

          <div className="flex items-center gap-4">
            <span className="text-2xl font-bold">$125.00</span>
            <span className="bg-black text-white rounded-lg px-4 py-1">
              50%
            </span>
          </div>
          <div className="mt-2 line-through text-gray-400 font-bold">
            $250.00
          </div>

          {/* QUANTITY + ADD TO CART */}
          <div className="flex gap-4 mt-[20px]">
            <div className="flex items-center bg-gray-100 rounded-lg">
              <button
                className="text-[#f97316] font-bold text-2xl px-5 py-2 cursor-pointer"
                onClick={handleDecrement}
              >
                -
              </button>
              <span className="text-black font-bold text-xl px-5">{count}</span>
              <button
                className="text-[#f97316] font-bold text-2xl px-5 py-2 cursor-pointer"
                onClick={handleIncrement}
              >
                +
              </button>
            </div>

            <button
              className="flex items-center gap-3 bg-[#f97316] hover:bg-orange-500 text-white font-bold py-4 px-8 rounded-lg cursor-pointer"
              onClick={handleAddToCart} // ✅ FIXED
            >
              <img src={cart} alt="cart icon" />
              <span>Add to cart</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
