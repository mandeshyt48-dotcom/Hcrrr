import { useState, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Filters from './components/Filters';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import { products as allProducts } from './data/products';
import { CategoryType, Product } from './types';

function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(5000);
  const [cartCount] = useState(0);

  const productCounts = useMemo(() => {
    return {
      tshirt: allProducts.filter(p => p.category === 'tshirt').length,
      jeans: allProducts.filter(p => p.category === 'jeans').length,
      shirt: allProducts.filter(p => p.category === 'shirt').length,
    };
  }, []);

  const filteredProducts = useMemo(() => {
    let filtered: Product[] = allProducts;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    filtered = filtered.filter(
      product => product.price >= minPrice && product.price <= maxPrice
    );

    return filtered;
  }, [selectedCategory, minPrice, maxPrice]);

  const handleCategoryChange = (category: CategoryType) => {
    setSelectedCategory(category);
  };

  const handlePriceFilter = (min: number, max: number) => {
    setMinPrice(min);
    setMaxPrice(max);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header cartCount={cartCount} />
      <Hero />

      <main className="max-w-7xl mx-auto px-6 py-8">
        <Filters
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          onPriceFilter={handlePriceFilter}
          productCounts={productCounts}
        />

        <ProductGrid products={filteredProducts} />
      </main>

      <Footer />
    </div>
  );
}

export default App;
