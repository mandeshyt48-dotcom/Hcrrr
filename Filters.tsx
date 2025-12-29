import { useState } from 'react';
import { CategoryType } from '../types';

interface FiltersProps {
  selectedCategory: CategoryType;
  onCategoryChange: (category: CategoryType) => void;
  onPriceFilter: (min: number, max: number) => void;
  productCounts: {
    tshirt: number;
    jeans: number;
    shirt: number;
  };
}

export default function Filters({
  selectedCategory,
  onCategoryChange,
  onPriceFilter,
  productCounts
}: FiltersProps) {
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(5000);

  const handleApplyFilter = () => {
    onPriceFilter(minPrice, maxPrice);
  };

  const categories = [
    { id: 'all' as CategoryType, label: 'All Products', count: productCounts.tshirt + productCounts.jeans + productCounts.shirt },
    { id: 'tshirt' as CategoryType, label: 'T-Shirts', count: productCounts.tshirt },
    { id: 'jeans' as CategoryType, label: 'Jeans', count: productCounts.jeans },
    { id: 'shirt' as CategoryType, label: 'Shirts', count: productCounts.shirt }
  ];

  return (
    <section className="bg-white rounded-lg shadow-md p-6 mb-8">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-[#1a1a2e] mb-4">Categories</h3>
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-[#4ecdc4] text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-[#4ecdc4] hover:text-white'
              }`}
            >
              {category.label} ({category.count})
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-[#1a1a2e] mb-4">Price Range</h3>
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="number"
            value={minPrice}
            onChange={(e) => setMinPrice(Number(e.target.value))}
            placeholder="Min ₹"
            min="0"
            max="5000"
            className="w-28 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4ecdc4]"
          />
          <span className="text-gray-600">to</span>
          <input
            type="number"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            placeholder="Max ₹"
            min="0"
            max="5000"
            className="w-28 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4ecdc4]"
          />
          <button
            onClick={handleApplyFilter}
            className="bg-[#1a1a2e] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#0f0f1f] transition-colors duration-300"
          >
            Apply
          </button>
        </div>
      </div>
    </section>
  );
}
