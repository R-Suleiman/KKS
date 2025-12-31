import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));

  if (!product) return <div className="text-center py-20 text-2xl">Product not found</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-5xl mx-auto px-4">
        <Link to="/shop" className="text-indigo-600 hover:underline mb-8 inline-block text-lg">&larr; Back to Shop</Link>
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden grid md:grid-cols-2 gap-8 p-8">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover rounded-xl" />
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
            <p className="text-xl text-gray-700 mb-6">{product.description}</p>
            <p className="text-3xl font-bold text-indigo-600 mb-8">${product.price}</p>
            <button className="w-full bg-indigo-600 text-white py-4 rounded-lg text-xl font-semibold hover:bg-indigo-700 transition">
              Add to Cart (Demo)
            </button>
            <p className="text-sm text-gray-500 mt-4 text-center">* Static demo – no real checkout</p>
          </div>
        </div>
      </div>
    </div>
  );
}