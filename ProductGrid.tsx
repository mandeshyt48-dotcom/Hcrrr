import { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
}

export default function ProductGrid({ products, isLoading = false }: ProductGridProps) {
  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-16">
        <div className="w-12 h-12 border-4 border-gray-200 border-t-[#4ecdc4] rounded-full animate-spin"></div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-xl text-gray-500">
          No products found matching your criteria. Try adjusting your filters.
        </p>
      </div>
    );
  }

  return (
    <section id="products" className="py-8">
      <h2 className="text-3xl font-bold text-center text-[#1a1a2e] mb-6">Our Products</h2>
      <p className="text-center text-gray-600 mb-8 font-medium">
        Showing {products.length} Product{products.length !== 1 ? 's' : ''}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
