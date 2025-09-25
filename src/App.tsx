import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './component/Navbar';
import Home from './pages/Home';
import CartPage from './pages/CartPage';

export default function App() {
  const [view, setView] = useState<'home' | 'cart'>('home');

  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        <Navbar onNavigate={(v) => setView(v as any)} />
        {view === 'home' && <Home />}
        {view === 'cart' && <CartPage />}
        <footer className="mt-12 bg-white border-t">
          <div className="max-w-6xl mx-auto p-4 text-center text-sm text-gray-600">
            © {new Date().getFullYear()} MyShop
          </div>
        </footer>
      </div>
    </CartProvider>
  );
}
