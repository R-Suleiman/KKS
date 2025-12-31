import { products, categories, testimonials } from '../data/products';
import { Link } from 'react-router-dom';

export default function Home() {
  const featured = products.slice(0, 6); // First 6 as featured

  return (
    <div className="bg-gray-50">
      {/* Hero */}
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-32">
        <div className="max-w-7xl mx-auto text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-4">KKS T-Shirt Shop</h1>
          <p className="text-xl md:text-3xl mb-8">Unique, comfy graphic tees for every style – express yourself!</p>
          <Link to="/shop" className="bg-white text-indigo-600 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition">Shop Now</Link>
        </div>
      </header>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto py-16 px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Featured Tees</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map(product => (
            <Link key={product.id} to={`/product/${product.id}`} className="block group">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl hover:scale-105 transition duration-300">
                <img src={product.image} alt={product.name} className="w-full h-72 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.description.substring(0, 60)}...</p>
                  <p className="text-2xl font-bold text-indigo-600">${product.price}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Categories Teaser */}
      <section className="bg-indigo-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Explore Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {categories.slice(1).map(cat => ( // Skip "All"
              <Link key={cat} to="/shop" className="block bg-white rounded-2xl shadow-xl p-6 text-center hover:scale-105 transition duration-300">
                <h3 className="text-2xl font-bold text-indigo-600 mb-2">{cat}</h3>
                <p className="text-gray-600">Discover unique designs in this style.</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto py-16 px-4">
        <h2 className="text-4xl font-bold text-center mb-12">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-xl p-6 text-center">
              <p className="text-gray-600 mb-4 italic">"{t.quote}"</p>
              <h4 className="font-bold">{t.name}</h4>
              <p className="text-sm text-gray-500">{t.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}