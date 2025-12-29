import { useState } from 'react';
import { ShoppingBag, MessageCircle } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'tshirt':
        return 'T-SHIRT';
      case 'jeans':
        return 'JEANS';
      case 'shirt':
        return 'SHIRT';
      default:
        return category.toUpperCase();
    }
  };

  const handleWhatsAppOrder = () => {
    const message = `Hi, I'm interested in ordering ${product.name} (₹${product.price})${
      selectedSize ? ` in size ${selectedSize}` : ''
    }`;
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300">
      <div className="relative">
        {product.badge && (
          <span className="absolute top-3 left-3 bg-[#ff6b6b] text-white px-3 py-1 rounded-full text-xs font-semibold z-10">
            {product.badge}
          </span>
        )}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover"
          loading="lazy"
        />
      </div>

      <div className="p-5">
        <div className="mb-2">
          <span className="text-[#4ecdc4] text-xs font-semibold uppercase tracking-wide">
            {getCategoryLabel(product.category)}
          </span>
        </div>

        <h3 className="text-lg font-semibold text-[#1a1a2e] mb-2 h-14 overflow-hidden">
          {product.name}
        </h3>

        <p className="text-2xl font-bold text-[#ff6b6b] mb-3">₹{product.price}</p>

        {product.sizes && product.sizes.length > 0 && (
          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-2">Select Size:</p>
            <div className="flex gap-2 flex-wrap">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-10 h-10 flex items-center justify-center border rounded transition-all duration-200 ${
                    selectedSize === size
                      ? 'border-[#4ecdc4] bg-[#4ecdc4] text-white'
                      : 'border-gray-300 hover:border-[#4ecdc4]'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-2">
          <button className="w-full bg-[#1a1a2e] text-white py-2.5 rounded-lg font-semibold hover:bg-[#0f0f1f] transition-colors duration-300 flex items-center justify-center gap-2">
            <ShoppingBag className="w-4 h-4" />
            Buy Now
          </button>

          <button
            onClick={handleWhatsAppOrder}
            className="w-full bg-[#25D366] text-white py-2.5 rounded-lg font-semibold hover:bg-[#1da851] transition-colors duration-300 flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            Order on WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}
