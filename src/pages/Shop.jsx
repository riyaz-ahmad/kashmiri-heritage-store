import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Filter, ChevronDown, Search, ShoppingBag } from 'lucide-react';
import Button from '../components/ui/Button';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';

// Assets
const shopHeaderImage = "/assets/hero.png"; // Fallback to hero image

const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState(2000);
  const [sortBy, setSortBy] = useState('featured');
  const { addToCart } = useCart();

  const categories = ['All', 'Saffron', 'Walnuts', 'Almonds', 'Honey', 'Dried Fruits', 'Wellness'];

  const filteredProducts = products.filter(product => {
    const categoryMatch = selectedCategory === 'All' || product.category === selectedCategory;
    const priceMatch = product.price <= priceRange;
    return categoryMatch && priceMatch;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    return 0; // Featured/Default
  });

  const handleAddToCart = (e, product) => {
    e.preventDefault(); // Prevent navigation if clicking the button inside a Link (though button is outside here)
    addToCart(product);
    // Optional: Show toast notification
  };

  return (
    <div className="space-y-12">
      {/* Shop Header */}
      <div className="relative h-64 rounded-xl overflow-hidden shadow-md mx-4 md:mx-0">
        <img src={shopHeaderImage} alt="Shop Header" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center p-6">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-2">Our Collection</h1>
          <p className="text-orange-100 text-lg">Handpicked treasures from the Himalayas</p>
        </div>
      </div>

      <div className="container mx-auto px-4 flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 space-y-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-orange-50">
            <div className="flex items-center gap-2 mb-4 text-secondary font-bold text-lg">
              <Filter className="w-5 h-5" /> Filters
            </div>

            {/* Categories */}
            <div className="mb-6">
              <h3 className="font-bold mb-3 text-sm uppercase tracking-wider text-gray-500">Categories</h3>
              <ul className="space-y-2">
                {categories.map(category => (
                  <li key={category}>
                    <button
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full text-left px-3 py-2 rounded-md transition-colors ${selectedCategory === category ? 'bg-orange-100 text-primary font-bold' : 'text-gray-600 hover:bg-gray-50'}`}
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Price Range */}
            <div>
              <h3 className="font-bold mb-3 text-sm uppercase tracking-wider text-gray-500">Max Price: ₹{priceRange}</h3>
              <input
                type="range"
                min="0"
                max="2000"
                step="100"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-primary"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>₹0</span>
                <span>₹2000+</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-1">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4 bg-white p-4 rounded-xl shadow-sm border border-orange-50">
            <p className="text-gray-500 text-sm">Showing <span className="font-bold text-secondary">{filteredProducts.length}</span> products</p>

            <div className="flex items-center gap-4">
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-gray-50 border border-gray-200 text-gray-700 py-2 px-4 pr-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <div key={product.id} className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-orange-50">
                  <div className="h-56 overflow-hidden relative bg-gray-100">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <button className="absolute bottom-4 right-4 bg-white p-2 rounded-full shadow-md text-primary hover:bg-primary hover:text-white transition-colors translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 duration-300">
                      <Search className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="p-5">
                    <div className="text-xs font-bold text-primary mb-1 uppercase tracking-wider">{product.category}</div>
                    <h3 className="text-lg font-serif font-bold text-secondary mb-2">{product.name}</h3>
                    <div className="flex justify-between items-center mt-4">
                      <span className="text-xl font-bold text-gray-900">₹{product.price}<span className="text-xs text-gray-500 font-normal">/{product.unit}</span></span>
                      <div className="flex gap-2">
                        <button
                          onClick={(e) => handleAddToCart(e, product)}
                          className="p-2 bg-gray-100 text-secondary rounded-full hover:bg-primary hover:text-white transition-colors"
                          title="Add to Cart"
                        >
                          <ShoppingBag className="w-4 h-4" />
                        </button>
                        <Link to={`/product/${product.id}`}>
                          <Button className="px-4 py-1 text-sm">View</Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
              <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
              <button
                onClick={() => { setSelectedCategory('All'); setPriceRange(2000); }}
                className="mt-4 text-primary font-bold hover:underline"
              >
                Clear Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Shop;
