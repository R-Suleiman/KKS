import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="mb-4">© 2025 KKS T-Shirt Shop. All rights reserved.</p>
        <div className="flex justify-center space-x-6">
          <a href="#" className="hover:text-indigo-400"><FaFacebook size={24} /></a>
          <a href="#" className="hover:text-indigo-400"><FaTwitter size={24} /></a>
          <a href="#" className="hover:text-indigo-400"><FaInstagram size={24} /></a>
        </div>
      </div>
    </footer>
  );
}