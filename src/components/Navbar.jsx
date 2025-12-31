import { Link } from 'react-router-dom';
import { FaTshirt } from 'react-icons/fa';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center text-2xl font-bold text-indigo-600">
          <FaTshirt className="mr-2" /> KKS
        </Link>
        <div className="space-x-6">
          <Link to="/" className="text-gray-700 hover:text-indigo-600 transition">Home</Link>
          <Link to="/shop" className="text-gray-700 hover:text-indigo-600 transition">Shop</Link>
          <Link to="/about" className="text-gray-700 hover:text-indigo-600 transition">About</Link>
          <Link to="/contact" className="text-gray-700 hover:text-indigo-600 transition">Contact</Link>
        </div>
      </div>
    </nav>
  );
}