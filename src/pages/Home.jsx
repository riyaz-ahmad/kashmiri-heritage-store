import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShoppingBag } from 'lucide-react';
import Button from '../components/ui/Button';
import { products } from '../data/products';

// Assets
const heroImage = "/assets/hero.png";

const Home = () => {
  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/30 z-10"></div>
        <img
          src={heroImage}
          alt="Kashmiri Saffron Fields"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-start text-white">
          <span className="bg-primary/90 text-white px-4 py-1 rounded-full text-sm font-bold mb-6 tracking-widest uppercase">
            Authentic from Kashmir
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
            The Gold of <br /> the Himalayas
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-xl font-light text-orange-50">
            Experience the world's finest saffron, walnuts, and dry fruits, directly from the valley to your doorstep.
          </p>
          <div className="flex gap-4">
            <Link to="/shop">
              <Button size="lg" className="bg-primary hover:bg-orange-600 text-white border-none">
                Shop Collection
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="outline" size="lg" className="text-white border-white hover:bg-white/10">
                Our Story
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary mb-4">Featured Treasures</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Handpicked from the finest orchards of Kashmir, bringing you the taste of purity and tradition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.slice(0, 3).map((product) => (
            <div key={product.id} className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-orange-50">
              <div className="h-64 overflow-hidden bg-gray-100 relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md flex items-center gap-1 text-xs font-bold text-secondary shadow-sm">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" /> {product.rating}
                </div>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-serif font-bold text-secondary mb-2">{product.name}</h3>
                <p className="text-primary font-bold text-lg mb-4">₹{product.price} / {product.unit}</p>
                <Link to={`/product/${product.id}`}>
                  <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-colors">
                    View Details
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/shop" className="inline-flex items-center gap-2 text-primary font-bold hover:text-orange-600 transition-colors border-b-2 border-primary pb-1">
            View All Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Story Section */}
      <section className="bg-secondary text-white py-20">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-primary/30"></div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-primary/30"></div>
              <img src={heroImage} alt="Kashmir Valley" className="rounded-lg shadow-2xl w-full object-cover h-96 grayscale hover:grayscale-0 transition-all duration-700" />
            </div>
          </div>
          <div className="w-full md:w-1/2 space-y-6">
            <h2 className="text-4xl font-serif font-bold text-orange-50">The Spirit of Kashmir</h2>
            <p className="text-gray-300 leading-relaxed">
              Nestled in the lap of the Himalayas, our orchards have been cultivating the finest dry fruits for generations.
              We believe in preserving the traditional methods of harvesting, ensuring that every saffron strand and walnut
              retains its natural purity and potency.
            </p>
            <p className="text-gray-300 leading-relaxed">
              When you choose us, you're not just buying a product; you're supporting local farmers and bringing a piece
              of Kashmiri heritage into your home.
            </p>
            <Button className="bg-primary hover:bg-orange-600 text-white border-none mt-4">
              Read Our Story
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
