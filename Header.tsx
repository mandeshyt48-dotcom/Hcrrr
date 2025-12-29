import { useState } from 'react';
import { ShoppingCart, Menu, X, Shirt } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
}

export default function Header({ cartCount }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className="bg-[#1a1a2e] text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Shirt className="text-[#ff6b6b] w-7 h-7" />
            <h1 className="text-2xl font-bold">
              Mandesh <span className="text-[#4ecdc4]">YT</span> Store
            </h1>
          </div>

          <button
            className="md:hidden text-white text-2xl"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>

          <nav
            className={`${
              isMobileMenuOpen
                ? 'flex opacity-100 translate-y-0'
                : 'hidden opacity-0 -translate-y-full'
            } md:flex md:opacity-100 md:translate-y-0 absolute md:relative top-full left-0 w-full md:w-auto bg-[#1a1a2e] md:bg-transparent transition-all duration-300 ease-in-out shadow-lg md:shadow-none`}
          >
            <ul className="flex flex-col md:flex-row gap-0 md:gap-6 p-6 md:p-0">
              <li>
                <button
                  onClick={() => scrollToSection('hero')}
                  className="block w-full md:w-auto text-left py-3 md:py-0 hover:text-[#4ecdc4] transition-colors duration-300 border-b border-white/10 md:border-0"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('products')}
                  className="block w-full md:w-auto text-left py-3 md:py-0 hover:text-[#4ecdc4] transition-colors duration-300 border-b border-white/10 md:border-0"
                >
                  T-Shirts
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('products')}
                  className="block w-full md:w-auto text-left py-3 md:py-0 hover:text-[#4ecdc4] transition-colors duration-300 border-b border-white/10 md:border-0"
                >
                  Jeans
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('products')}
                  className="block w-full md:w-auto text-left py-3 md:py-0 hover:text-[#4ecdc4] transition-colors duration-300 border-b border-white/10 md:border-0"
                >
                  Shirts
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="block w-full md:w-auto text-left py-3 md:py-0 hover:text-[#4ecdc4] transition-colors duration-300"
                >
                  Contact
                </button>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <button className="relative hover:text-[#4ecdc4] transition-colors duration-300" aria-label="Shopping cart">
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#ff6b6b] text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-semibold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
