import { useCart } from '../context/CartContext';
import logo from '../assets/images/logo.svg';
import iconCart from '../assets/icons/icon-cart.svg';
import avatar from '../assets/images/image-avatar.png';

export default function Navbar({
  onNavigate,
}: {
  onNavigate: (view: string) => void;
}) {
  const { cart } = useCart();
  const count = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <header className="bg-white shadow">
      <div className="max-w-6xl mx-auto px-4 py-6 flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <button
            onClick={() => onNavigate('home')}
            className="text-xl font-bold cursor-pointer"
          >
            <img src={logo} alt="MyShop Logo" />
          </button>
          <nav className="hidden md:flex space-x-6 text-sm text-gray-600">
            <button
              onClick={() => onNavigate('collection')}
              className="nav-underline"
            >
              Collection
            </button>
            <button onClick={() => onNavigate('man')} className="nav-underline">
              Man
            </button>
            <button
              onClick={() => onNavigate('woman')}
              className="nav-underline"
            >
              Woman
            </button>
            <button
              onClick={() => onNavigate('about')}
              className="nav-underline"
            >
              About
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="nav-underline"
            >
              Contact
            </button>
          </nav>
        </div>

        <div className="space-x-6 inline-flex items-center ">
          <button
            onClick={() => onNavigate('cart')}
            className="relative   hover:bg-gray-50 cursor-pointer"
          >
            <img src={iconCart} alt="Cart" className=" w-5 h-5" />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                {count}
              </span>
            )}
          </button>

          <button
            onClick={() => onNavigate('cart')}
            className="relative hover:bg-gray-50 cursor-pointer"
          >
            <img
              src={avatar}
              alt="Avatar"
              className=" w-10 h-10 border-2 border-[#f97316] rounded-full"
            />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
